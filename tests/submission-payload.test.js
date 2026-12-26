import test from "node:test";
import assert from "node:assert/strict";
import { scorePersonality } from "../lib/personality.js";
import { calculateCharts } from "../lib/engines.js";
import { encryptJson, decryptJson } from "../lib/security.js";
import {
  buildSubmissionPayload,
  SUBMISSION_PAYLOAD_SCHEMA_VERSION
} from "../lib/submission-payload.js";

const answers = Object.fromEntries(
  Array.from({ length: 50 }, (_, index) => [String(index + 1), 3])
);
const birthData = {
  date: "1991-10-18",
  time: "08:30",
  timezone: "Asia/Jakarta",
  gender: "female",
  timeConfidence: "exact_record"
};

test("encrypted submission bundle retains all three engine outputs and provenance", () => {
  const personality = scorePersonality(answers);
  const charts = calculateCharts(birthData);
  const payload = buildSubmissionPayload({
    participantId: "00000000-0000-4000-8000-000000000001",
    createdAt: new Date("2026-12-27T00:00:00.000Z"),
    expiresAt: new Date("2027-01-26T00:00:00.000Z"),
    instrumentVersion: personality.instrumentVersion,
    answers,
    personality,
    birthChartConsent: true,
    birthData,
    charts,
    chartStatus: "calculated",
    chartEngineStatus: charts.engineStatus
  });

  const restored = decryptJson(encryptJson(payload));
  assert.equal(restored.payloadSchemaVersion, SUBMISSION_PAYLOAD_SCHEMA_VERSION);
  assert.equal(Object.keys(restored.answers).length, 50);
  assert.deepEqual(restored.answers, answers);
  assert.equal(restored.personality.scoringEngineVersion, "BZI-IPIP-BFM50-SUM-1");
  assert.equal(restored.personality.scores.extraversion.rawScore, 30);
  assert.equal(restored.charts.featureSchemaVersion, "CHART_FEATURES_V1");
  assert.ok(restored.charts.bazi.pillars.day.ganZhi);
  assert.equal(restored.charts.ziwei.palaces.length, 12);
  assert.deepEqual(restored.chartEngineStatus, { bazi: "calculated", ziwei: "calculated" });
  assert.ok(restored.charts.engineVersions.bazi);
  assert.ok(restored.charts.engineVersions.ziwei);
  assert.ok(restored.charts.conventionProfiles.bazi);
  assert.ok(restored.charts.conventionProfiles.ziwei);
});

test("partial chart payload keeps the successful engine and explicit failure status", () => {
  const payload = buildSubmissionPayload({
    participantId: "00000000-0000-4000-8000-000000000002",
    createdAt: new Date("2026-12-27T00:00:00.000Z"),
    expiresAt: new Date("2027-01-26T00:00:00.000Z"),
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers,
    personality: scorePersonality(answers),
    birthChartConsent: true,
    birthData,
    charts: {
      featureSchemaVersion: "CHART_FEATURES_V1",
      engineVersions: { bazi: "@openfate/bazi-engine@2.2.0", ziwei: "iztro@2.7.1" },
      conventionProfiles: {
        bazi: "BAZI_CIVIL_ZI23_V1",
        ziwei: "ZIWEI_IZTRO_DEFAULT_CIVIL_FORWARD_V1"
      },
      timeQuality: { boundarySensitive: false },
      engineStatus: { bazi: "failed", ziwei: "calculated" },
      bazi: null,
      ziwei: { palaces: [{ name: "synthetic palace" }] }
    },
    chartStatus: "failed",
    chartEngineStatus: { bazi: "failed", ziwei: "calculated" }
  });

  const restored = decryptJson(encryptJson(payload));
  assert.equal(restored.chartStatus, "failed");
  assert.equal(restored.chartEngineStatus.bazi, "failed");
  assert.equal(restored.chartEngineStatus.ziwei, "calculated");
  assert.equal(restored.charts.bazi, null);
  assert.deepEqual(restored.charts.ziwei, { palaces: [{ name: "synthetic palace" }] });
});
