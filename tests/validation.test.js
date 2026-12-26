import test from "node:test";
import assert from "node:assert/strict";
import { CONSENT_VERSION, getIztroTimeIndex, getBoundaryWarning, validateAssessmentBody } from "../lib/validation.js";

test("maps local clock time to Iztro timeIndex", () => {
  assert.equal(getIztroTimeIndex("00:30"), 0);
  assert.equal(getIztroTimeIndex("01:00"), 1);
  assert.equal(getIztroTimeIndex("02:59"), 1);
  assert.equal(getIztroTimeIndex("03:00"), 2);
  assert.equal(getIztroTimeIndex("05:00"), 3);
  assert.equal(getIztroTimeIndex("21:30"), 11);
  assert.equal(getIztroTimeIndex("23:00"), 12);
  assert.throws(() => getIztroTimeIndex("25:00"), /format/);
});

test("flags time within five minutes of a shichen boundary", () => {
  assert.equal(getBoundaryWarning("04:58").boundarySensitive, true);
  assert.equal(getBoundaryWarning("04:45").boundarySensitive, false);
  assert.equal(getBoundaryWarning("23:03").boundarySensitive, true);
});

test("validates a psychology-only beta submission without birth data", () => {
  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3]));
  const result = validateAssessmentBody({
    adultConfirmed: true,
    personalityConsent: true,
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers,
    birthChartConsent: false
  }, new Date("2026-12-27T00:00:00Z"));
  assert.equal(result.consentVersion, CONSENT_VERSION);
  assert.equal(CONSENT_VERSION, "BZI-BETA-2026-12-27-v2");
  assert.equal(result.birthData, null);
  assert.equal(result.birthChartConsent, false);
});

test("requires adult, valid timezone and a declared gender only for chart consent", () => {
  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3]));
  const base = {
    adultConfirmed: true,
    personalityConsent: true,
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers,
    birthChartConsent: true,
    birthData: {
      date: "1990-01-01",
      location: "Bandung, Indonesia",
      time: "08:30",
      timezone: "Asia/Jakarta",
      gender: "female",
      timeConfidence: "family_memory"
    }
  };
  assert.equal(validateAssessmentBody(base, new Date("2026-12-27T00:00:00Z")).birthData.date, "1990-01-01");
  assert.equal(validateAssessmentBody({ ...base, birthData: { ...base.birthData, location: "  Bandung   ,  Indonesia  " } }, new Date("2026-12-27T00:00:00Z")).birthData.location, "Bandung, Indonesia");
  assert.throws(() => validateAssessmentBody({ ...base, birthData: { ...base.birthData, location: " " } }, new Date("2026-12-27T00:00:00Z")), /lokasi kelahiran/);
  assert.throws(() => validateAssessmentBody({ ...base, birthData: { ...base.birthData, timezone: "Europe/London" } }, new Date("2026-12-27T00:00:00Z")), /Zona waktu/);
  assert.throws(() => validateAssessmentBody({ ...base, birthData: { ...base.birthData, date: "2012-01-01" } }, new Date("2026-12-27T00:00:00Z")), /18 tahun/);
});
