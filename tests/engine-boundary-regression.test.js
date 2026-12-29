import test from "node:test";
import assert from "node:assert/strict";
import { calculateCharts } from "../lib/engines.js";

const base = { date: "1991-10-18", gender: "female", timeConfidence: "exact_record" };

test("BaZi pillars are invariant for the same UTC instant across supported Indonesian timezones", () => {
  // 1991-10-18T01:30:00Z represented as local wall-clock time in each zone.
  const cases = [
    { time: "08:30", timezone: "Asia/Jakarta" },
    { time: "09:30", timezone: "Asia/Makassar" },
    { time: "10:30", timezone: "Asia/Jayapura" }
  ];
  const results = cases.map((item) => calculateCharts({ ...base, ...item }));
  for (const result of results) assert.equal(result.engineStatus.bazi, "calculated");
  const datePillars = ["year", "month", "day"];
  for (const result of results.slice(1)) {
    for (const pillar of datePillars) {
      assert.deepEqual(result.bazi.pillars[pillar], results[0].bazi.pillars[pillar]);
    }
    assert.deepEqual(result.bazi.dayMaster, results[0].bazi.dayMaster);
  }
  // Hour pillar intentionally follows local civil wall-clock time in this profile.
  assert.notEqual(results[0].bazi.pillars.hour.ganZhi, results[1].bazi.pillars.hour.ganZhi);
  assert.equal(results[1].bazi.pillars.hour.ganZhi, results[2].bazi.pillars.hour.ganZhi);
});

test("Zi Wei output preserves complete palace and transformation structure across all 13 time indices", () => {
  const times = [
    "00:30", "01:30", "03:30", "05:30", "07:30", "09:30", "11:30",
    "13:30", "15:30", "17:30", "19:30", "21:30", "23:30"
  ];
  for (const time of times) {
    const result = calculateCharts({ ...base, time, timezone: "Asia/Jakarta" });
    assert.equal(result.engineStatus.ziwei, "calculated", "calculation at " + time);
    const palaces = result.ziwei.palaces;
    assert.equal(palaces.length, 12, "12 palaces at " + time);
    assert.equal(new Set(palaces.map((p) => p.index)).size, 12, "unique indices at " + time);
    assert.equal(new Set(palaces.map((p) => p.name)).size, 12, "unique palace names at " + time);
    for (const palace of palaces) {
      assert.ok(palace.name, "palace name at " + time);
      assert.ok(palace.earthlyBranch, "earthly branch at " + time);
      assert.ok(palace.heavenlyStem, "heavenly stem at " + time);
      for (const group of ["majorStars", "minorStars", "adjectiveStars"]) {
        assert.ok(Array.isArray(palace[group]), group + " array at " + time);
      }
    }
    const expected = palaces.flatMap((p) =>
      ["majorStars", "minorStars", "adjectiveStars"].flatMap((group) =>
        p[group].filter((star) => star.mutagen).map((star) => ({
          palace: p.name, star: star.name, transformation: star.mutagen, starType: star.type
        }))
      )
    );
    assert.deepEqual(result.ziwei.birthTransformations, expected);
  }
});
