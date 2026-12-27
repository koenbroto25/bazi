import test from "node:test";
import assert from "node:assert/strict";
import {
  handleAssessment,
  handleCleanup,
  handleDelete
} from "../lib/http-handlers.js";
import { saveSubmission } from "../lib/db.js";

process.env.NODE_ENV = "test";
process.env.ALLOW_IN_MEMORY_DEV = "true";
delete process.env.DATABASE_URL;

function response() {
  return {
    statusCode: 200,
    headers: {},
    body: "",
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    end(value = "") { this.body = String(value); },
    json() { return JSON.parse(this.body); }
  };
}

function answers(value = 3) {
  return Object.fromEntries(Array.from({ length: 50 }, (_, i) => [String(i + 1), value]));
}

let syntheticRequestSequence = 0;
function request(body, overrides = {}) {
  syntheticRequestSequence += 1;
  return {
    method: "POST",
    ip: "198.51.100." + syntheticRequestSequence,
    headers: {
      host: "bazi.example.test",
      origin: "https://bazi.example.test",
      "content-type": "application/json"
    },
    body,
    ...overrides
  };
}

function validPayload() {
  return {
    adultConfirmed: true,
    personalityConsent: true,
    birthChartConsent: false,
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers: answers()
  };
}

test("synthetic API rejects unsupported methods with no-store security headers", async () => {
  const res = response();
  await handleAssessment({ method: "GET", headers: { host: "bazi.example.test" } }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers["cache-control"], "no-store");
  assert.equal(res.headers["x-content-type-options"], "nosniff");
});

test("synthetic API requires JSON content type for assessment and deletion", async () => {
  const assessment = response();
  await handleAssessment(request(validPayload(), {
    headers: { host: "bazi.example.test", origin: "https://bazi.example.test" }
  }), assessment);
  assert.equal(assessment.statusCode, 415);

  const deletion = response();
  await handleDelete(request({ token: "x".repeat(32) }, {
    headers: { host: "bazi.example.test", origin: "https://bazi.example.test" }
  }), deletion);
  assert.equal(deletion.statusCode, 415);
});

test("synthetic API rejects malformed and oversized JSON before calculation", async () => {
  const malformed = response();
  await handleAssessment(request("{not-json"), malformed);
  assert.equal(malformed.statusCode, 400);

  const oversized = response();
  await handleAssessment(request(JSON.stringify({ ...validPayload(), extra: "x".repeat(100 * 1024) })), oversized);
  assert.equal(oversized.statusCode, 413);
  assert.match(oversized.json().error, /terlalu besar/);
});

test("synthetic API rejects cross-origin mutation requests", async () => {
  const res = response();
  await handleAssessment(request(validPayload(), {
    headers: {
      host: "bazi.example.test",
      origin: "https://attacker.example",
      "content-type": "application/json"
    }
  }), res);
  assert.equal(res.statusCode, 403);
});

test("synthetic API enforces adult eligibility, personality consent and complete answers", async () => {
  const cases = [
    [{ ...validPayload(), adultConfirmed: false }, /18 tahun/],
    [{ ...validPayload(), personalityConsent: false }, /Persetujuan/],
    [{ ...validPayload(), answers: Object.fromEntries([["1", 3]]) }, /50 jawaban/],
    [{ ...validPayload(), answers: answers(6) }, /Jawaban nomor/]
  ];
  for (const [body, message] of cases) {
    const res = response();
    await handleAssessment(request(body), res);
    assert.equal(res.statusCode, 400);
    assert.match(res.json().error, message);
  }
});

test("synthetic Big Five-only submission never echoes birth details or raw answers", async () => {
  const payload = {
    ...validPayload(),
    birthData: {
      date: "1991-10-18",
      location: "Synthetic City",
      time: "08:30",
      timezone: "Asia/Jakarta",
      gender: "female",
      timeConfidence: "exact_record"
    }
  };
  const res = response();
  await handleAssessment(request(payload), res);
  assert.equal(res.statusCode, 201);
  const result = res.json();
  assert.equal(result.chartStatus, "not_requested");
  assert.equal(result.chartResults, null);
  assert.equal("birthData" in result, false);
  assert.equal("answers" in result, false);

  const deletion = response();
  await handleDelete(request({ token: result.deletionToken }), deletion);
  assert.equal(deletion.statusCode, 200);
  assert.equal(deletion.json().deleted, true);
});

test("synthetic deletion rejects malformed tokens and treats unknown tokens idempotently", async () => {
  const malformed = response();
  await handleDelete(request({ token: "short" }), malformed);
  assert.equal(malformed.statusCode, 400);

  const unknown = response();
  await handleDelete(request({ token: "z".repeat(32) }), unknown);
  assert.equal(unknown.statusCode, 200);
  assert.equal(unknown.json().deleted, false);
});

test("synthetic retention cleanup requires its bearer secret and removes only expired records", async () => {
  const previous = process.env.CRON_SECRET;
  process.env.CRON_SECRET = "synthetic-cron-secret-not-production";
  try {
    await saveSubmission({
      participantId: "expired-synthetic",
      expiresAt: "2020-01-01T00:00:00.000Z",
      deletionTokenHash: "expired-hash"
    });
    await saveSubmission({
      participantId: "active-synthetic",
      expiresAt: "2099-01-01T00:00:00.000Z",
      deletionTokenHash: "active-hash"
    });

    const denied = response();
    await handleCleanup({
      method: "GET",
      headers: { authorization: "Bearer wrong-secret" }
    }, denied);
    assert.equal(denied.statusCode, 401);

    const cleaned = response();
    await handleCleanup({
      method: "GET",
      headers: { authorization: "Bearer synthetic-cron-secret-not-production" }
    }, cleaned);
    assert.equal(cleaned.statusCode, 200);
    assert.equal(cleaned.json().deleted, 1);

    const repeated = response();
    await handleCleanup({
      method: "GET",
      headers: { authorization: "Bearer synthetic-cron-secret-not-production" }
    }, repeated);
    assert.equal(repeated.statusCode, 200);
    assert.equal(repeated.json().deleted, 0);
  } finally {
    if (previous === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = previous;
  }
});
