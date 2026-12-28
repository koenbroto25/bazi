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
  assert.equal(CONSENT_VERSION, "BZI-BETA-2026-12-27-v3");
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
  assert.throws(() => validateAssessmentBody({ ...base, birthData: { ...base.birthData, timezone: "Mars/Olympus" } }, new Date("2026-12-27T00:00:00Z")), /Zona waktu IANA/);
  assert.throws(() => validateAssessmentBody({ ...base, birthData: { ...base.birthData, date: "2012-01-01" } }, new Date("2026-12-27T00:00:00Z")), /18 tahun/);
});


test("normalizes historical civil time with the IANA timezone database", async () => {
  const { normalizeBirthTime } = await import("../lib/validation.js");
  const winter = normalizeBirthTime("1990-01-01", "08:30", "Europe/London");
  const summer = normalizeBirthTime("1990-07-01", "08:30", "Europe/London");
  assert.equal(winter.utcOffsetMinutes, 0);
  assert.equal(summer.utcOffsetMinutes, 60);
  assert.equal(winter.utcInstant, "1990-01-01T08:30:00.000Z");
  assert.equal(summer.utcInstant, "1990-07-01T07:30:00.000Z");
  assert.equal(winter.normalizationVersion, "IANA_WALLCLOCK_V1");
});

test("rejects nonexistent and ambiguous civil times around historical DST transitions", async () => {
  const { normalizeBirthTime } = await import("../lib/validation.js");
  assert.throws(() => normalizeBirthTime("2024-03-31", "01:30", "Europe/London"), /tidak ada/);
  assert.throws(() => normalizeBirthTime("2024-10-27", "01:30", "Europe/London"), /ambigu/);
});


test("normalizes known Indonesian city names and rejects a mismatched time zone", () => {
  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3]));
  const base = {
    adultConfirmed: true, personalityConsent: true, instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers, birthChartConsent: true,
    birthData: {
      date: "1990-01-01", location: "  Banjarmasin   ,  Indonesia ", time: "08:30",
      timezone: "Asia/Makassar", gender: "female", timeConfidence: "exact_record"
    }
  };
  const result = validateAssessmentBody(base, new Date("2026-12-27T00:00:00Z"));
  assert.equal(result.birthData.location, "Banjarmasin, Indonesia");
  assert.equal(result.birthData.locationTimezoneSource, "indonesia_city_map_v1");
  assert.equal(result.birthData.timezone, "Asia/Makassar");
  assert.throws(() => validateAssessmentBody({
    ...base, birthData: { ...base.birthData, timezone: "Asia/Jakarta" }
  }, new Date("2026-12-27T00:00:00Z")), /Zona waktu tidak cocok/);
});


test("covers every Zi Wei timeIndex hour and minute position", () => {
  for (let hour = 0; hour < 24; hour += 1) {
    const expected = hour === 0 ? 0 : hour === 23 ? 12 : Math.floor((hour + 1) / 2);
    for (const minute of ["00", "30", "59"]) {
      const time = String(hour).padStart(2, "0") + ":" + minute;
      assert.equal(getIztroTimeIndex(time), expected, `unexpected timeIndex for ${time}`);
    }
  }
});

test("checks exact, five-minute and six-minute shichen boundary distances", () => {
  for (const boundaryHour of [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]) {
    const boundary = boundaryHour * 60;
    const asTime = (minutes) => {
      const normalized = (minutes + 1440) % 1440;
      return String(Math.floor(normalized / 60)).padStart(2, "0") + ":" +
        String(normalized % 60).padStart(2, "0");
    };
    assert.equal(getBoundaryWarning(asTime(boundary)).boundarySensitive, true);
    assert.equal(getBoundaryWarning(asTime(boundary - 5)).boundarySensitive, true);
    assert.equal(getBoundaryWarning(asTime(boundary - 6)).boundarySensitive, false);
  }
});
