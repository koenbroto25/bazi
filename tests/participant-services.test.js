import test from "node:test";
import assert from "node:assert/strict";
import { handleDraft, handleParticipantRights, handleSupport, handleAdmin } from "../lib/participant-handlers.js";
import { handleAssessment } from "../lib/http-handlers.js";
import { hashAdminToken } from "../lib/participant-security.js";

process.env.NODE_ENV = "test";
process.env.ALLOW_IN_MEMORY_DEV = "true";
delete process.env.DATABASE_URL;

function response() {
  return {
    statusCode: 200, headers: {}, body: "",
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    end(value = "") { this.body = String(value); },
    json() { return JSON.parse(this.body); }
  };
}
function req(body, { ip = "198.51.100.11", query = {}, headers = {} } = {}) {
  return {
    method: "POST", ip, query,
    headers: {
      host: "bazi.example.test", origin: "https://bazi.example.test",
      "content-type": "application/json", ...headers
    },
    body
  };
}
function answers(value = 3) {
  return Object.fromEntries(Array.from({ length: 50 }, (_, i) => [String(i + 1), value]));
}
function assessmentBody() {
  return {
    adultConfirmed: true, personalityConsent: true, birthChartConsent: false,
    instrumentVersion: "IPIP-BFM-50-ID-v1", answers: answers()
  };
}

test("draft requires separate consent and rotates the one-time recovery token", async () => {
  const denied = response();
  await handleDraft(req({ action: "create", adultConfirmed: true, personalityConsent: true, draftConsent: false }), denied);
  assert.equal(denied.statusCode, 400);

  const created = response();
  await handleDraft(req({
    action: "create", adultConfirmed: true, personalityConsent: true, draftConsent: true,
    answers: { "1": 4 }, page: 0, chartConsent: false
  }), created);
  assert.equal(created.statusCode, 201);
  const first = created.json().resumeToken;
  assert.equal(typeof first, "string");
  assert.equal(first.length, 32);

  const recovered = response();
  await handleDraft(req({ action: "recover", resumeToken: first }), recovered);
  assert.equal(recovered.statusCode, 200);
  assert.deepEqual(recovered.json().draft.answers, { "1": 4 });
  const second = recovered.json().resumeToken;
  assert.notEqual(second, first);

  const replay = response();
  await handleDraft(req({ action: "recover", resumeToken: first }), replay);
  assert.equal(replay.statusCode, 404);

  const saved = response();
  await handleDraft(req({ action: "save", resumeToken: second, answers: { "1": 4, "2": 2 }, page: 1, chartConsent: false }), saved);
  assert.equal(saved.statusCode, 200);
  assert.notEqual(saved.json().resumeToken, second);

  const removed = response();
  await handleDraft(req({ action: "delete", resumeToken: saved.json().resumeToken }), removed);
  assert.equal(removed.json().deleted, true);
});

test("participant access token supports full export, correction and withdrawal", async () => {
  const created = response();
  await handleAssessment(req(assessmentBody(), { ip: "198.51.100.21" }), created);
  assert.equal(created.statusCode, 201);
  const { accessToken } = created.json();
  assert.ok(accessToken);

  const exported = response();
  await handleParticipantRights(req({ action: "export", accessToken }, { ip: "198.51.100.22" }), exported);
  assert.equal(exported.statusCode, 200);
  assert.equal(exported.json().record.answers["1"], 3);

  const corrected = response();
  await handleParticipantRights(req({
    action: "correct", accessToken, correction: { answers: answers(4), birthData: null }
  }, { ip: "198.51.100.23" }), corrected);
  assert.equal(corrected.statusCode, 200);
  assert.equal(corrected.json().correctionVersion, 1);

  const exportedAgain = response();
  await handleParticipantRights(req({ action: "access", accessToken }, { ip: "198.51.100.24" }), exportedAgain);
  assert.equal(exportedAgain.json().record.answers["1"], 4);

  const withdrawn = response();
  await handleParticipantRights(req({ action: "withdraw", accessToken }, { ip: "198.51.100.25" }), withdrawn);
  assert.equal(withdrawn.statusCode, 200);
  assert.equal(withdrawn.json().deleted, true);

  const after = response();
  await handleParticipantRights(req({ action: "export", accessToken }, { ip: "198.51.100.26" }), after);
  assert.equal(after.statusCode, 404);
});

test("private support requests are encrypted and role-gated admin can review them", async () => {
  const support = response();
  await handleSupport(req({
    category: "technical", message: "Tombol navigasi tidak merespons pada perangkat saya.", contact: "participant@example.test"
  }), support);
  assert.equal(support.statusCode, 201, JSON.stringify(support.json()));
  const ticketId = support.json().ticketReference;

  const ownerToken = "synthetic-owner-admin-token-that-is-long-enough";
  process.env.ADMIN_OWNER_TOKEN_SHA256 = hashAdminToken(ownerToken);
  const adminReq = (query, method = "GET", body) => ({
    method, ip: "198.51.100.31", query,
    headers: { host: "bazi.example.test", origin: "https://bazi.example.test", authorization: "Bearer " + ownerToken, "content-type": "application/json" },
    body
  });

  const list = response();
  await handleAdmin(adminReq({ view: "support" }), list);
  assert.equal(list.statusCode, 200);
  assert.ok(list.json().tickets.some((ticket) => ticket.ticketId === ticketId));

  const detail = response();
  await handleAdmin(adminReq({ view: "ticket", id: ticketId }), detail);
  assert.equal(detail.statusCode, 200);
  assert.match(detail.json().ticket.message, /navigasi/);

  const status = response();
  await handleAdmin(adminReq({ view: "support" }, "POST", { ticketId, status: "resolved" }), status);
  assert.equal(status.statusCode, 200);
  delete process.env.ADMIN_OWNER_TOKEN_SHA256;
});

test("admin role permissions deny operations summary to privacy-only token", async () => {
  const token = "synthetic-privacy-admin-token-long-enough-123";
  process.env.ADMIN_PRIVACY_TOKEN_SHA256 = hashAdminToken(token);
  const res = response();
  await handleAdmin({
    method: "GET", ip: "198.51.100.41", query: { view: "summary" },
    headers: { host: "bazi.example.test", origin: "https://bazi.example.test", authorization: "Bearer " + token }
  }, res);
  assert.equal(res.statusCode, 403);
  delete process.env.ADMIN_PRIVACY_TOKEN_SHA256;
});

test("assessment endpoint returns independent participant access credential", async () => {
  const res = response();
  await handleAssessment(req(assessmentBody(), { ip: "198.51.100.51" }), res);
  assert.equal(res.statusCode, 201);
  assert.equal(typeof res.json().accessToken, "string");
});
