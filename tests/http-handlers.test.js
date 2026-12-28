import test from "node:test";
import assert from "node:assert/strict";
import { handleAssessment, handleDelete, isPersistentSecurityConfigurationReady } from "../lib/http-handlers.js";

process.env.ALLOW_IN_MEMORY_DEV = "true";
delete process.env.DATABASE_URL;

function createResponse() {
  return {
    statusCode: 200,
    headers: {},
    body: "",
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    end(value = "") { this.body = String(value); },
    json() { return JSON.parse(this.body); }
  };
}
function createAnswers(value = 3) {
  return Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), value]));
}

test("assessment endpoint calculates Big Five, persists beta payload, and issues a deletion token", async () => {
  const req = {
    method: "POST",
    headers: { host: "localhost:3000", "content-type": "application/json" },
    body: {
      adultConfirmed: true,
      personalityConsent: true,
      birthChartConsent: false,
      instrumentVersion: "IPIP-BFM-50-ID-v1",
      answers: createAnswers(3)
    }
  };
  const res = createResponse();
  await handleAssessment(req, res);
  assert.equal(res.statusCode, 201);
  const result = res.json();
  assert.equal(result.chartStatus, "not_requested");
  assert.equal(result.chartResults, null);
  assert.equal(result.personality.scores.extraversion.rawScore, 30);
  assert.equal(typeof result.deletionToken, "string");
  assert.ok(result.deletionToken.length >= 20);

  const deleteRes = createResponse();
  await handleDelete({
    method: "POST",
    headers: { host: "localhost:3000", "content-type": "application/json" },
    body: { token: result.deletionToken }
  }, deleteRes);
  assert.equal(deleteRes.statusCode, 200);
  assert.equal(deleteRes.json().deleted, true);
});

test("assessment endpoint calculates both charts only after separate chart consent", async () => {
  const res = createResponse();
  await handleAssessment({
    method: "POST",
    headers: { host: "localhost:3000", "content-type": "application/json" },
    body: {
      adultConfirmed: true,
      personalityConsent: true,
      birthChartConsent: true,
      instrumentVersion: "IPIP-BFM-50-ID-v1",
      answers: createAnswers(4),
      birthData: {
        date: "1991-10-18",
        location: "Bandung, Indonesia",
        time: "08:30",
        timezone: "Asia/Jakarta",
        gender: "female",
        timeConfidence: "exact_record"
      }
    }
  }, res);
  assert.equal(res.statusCode, 201);
  const result = res.json();
  assert.equal(result.chartStatus, "calculated");
  assert.equal(result.personality.scores.extraversion.rawScore, 30);
  assert.equal(result.timeBoundarySensitive, false);
  assert.equal(result.chartResults.featureSchemaVersion, "CHART_FEATURES_V1");
  assert.ok(result.chartResults.bazi.pillars.year.ganZhi);
  assert.equal(result.chartResults.ziwei.palaces.length, 12);
  assert.deepEqual(result.chartResults.engineStatus, { bazi: "calculated", ziwei: "calculated" });
  assert.equal("birthData" in result, false);
  assert.equal("answers" in result, false);
});


test("assessment response exposes separate status for both chart engines", async () => {
  const res = createResponse();
  await handleAssessment({
    method: "POST",
    headers: { host: "localhost:3000", "content-type": "application/json" },
    body: {
      adultConfirmed: true,
      personalityConsent: true,
      birthChartConsent: true,
      instrumentVersion: "IPIP-BFM-50-ID-v1",
      answers: createAnswers(3),
      birthData: {
        date: "1991-10-18",
        location: "Bandung, Indonesia",
        time: "08:30",
        timezone: "Asia/Jakarta",
        gender: "female",
        timeConfidence: "exact_record"
      }
    }
  }, res);
  assert.equal(res.statusCode, 201);
  assert.deepEqual(res.json().chartEngineStatus, { bazi: "calculated", ziwei: "calculated" });
});


test("persistent runtime readiness requires all correctly shaped production secrets", () => {
  const valid = {
    DATA_ENCRYPTION_KEY_HEX: "a".repeat(64),
    DELETE_TOKEN_HMAC_SECRET: "d".repeat(32),
    PARTICIPANT_TOKEN_HMAC_SECRET: "p".repeat(32),
    CRON_SECRET: "c".repeat(32)
  };
  assert.equal(isPersistentSecurityConfigurationReady(valid), true);
  assert.equal(isPersistentSecurityConfigurationReady({ ...valid, DATA_ENCRYPTION_KEY_HEX: "z".repeat(64) }), false);
  assert.equal(isPersistentSecurityConfigurationReady({ ...valid, DELETE_TOKEN_HMAC_SECRET: "short" }), false);
  assert.equal(isPersistentSecurityConfigurationReady({ ...valid, PARTICIPANT_TOKEN_HMAC_SECRET: "" }), false);
  assert.equal(isPersistentSecurityConfigurationReady({ ...valid, CRON_SECRET: "short" }), false);
});
