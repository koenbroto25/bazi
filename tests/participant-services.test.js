import test from "node:test";
import assert from "node:assert/strict";
import { handleDraft, handleParticipantRights } from "../lib/participant-handlers.js";
import { handleAssessment } from "../lib/http-handlers.js";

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
  assert.equal(saved.json().resumeToken, second);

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

test("assessment endpoint returns independent participant access credential", async () => {
  const res = response();
  await handleAssessment(req(assessmentBody(), { ip: "198.51.100.51" }), res);
  assert.equal(res.statusCode, 201);
  assert.equal(typeof res.json().accessToken, "string");
});

test("invalid participant and draft credentials fail closed without exposing records", async () => {
  const participant = response();
  await handleParticipantRights(req({
    action: "export", accessToken: "x".repeat(32)
  }), participant);
  assert.equal(participant.statusCode, 404);
  assert.equal("record" in participant.json(), false);

  const draft = response();
  await handleDraft(req({
    action: "recover", resumeToken: "y".repeat(32)
  }), draft);
  assert.equal(draft.statusCode, 404);
  assert.equal("draft" in draft.json(), false);
});
