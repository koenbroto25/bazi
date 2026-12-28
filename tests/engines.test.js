import test from "node:test";
import assert from "node:assert/strict";
import { calculateCharts, ENGINE_VERSIONS, CONVENTION_PROFILES } from "../lib/engines.js";

const fixture = {
  date: "1991-10-18",
  time: "08:30",
  timezone: "Asia/Jakarta",
  gender: "female",
  timeConfidence: "exact_record"
};

test("both chart engines return structured, versioned natal features", () => {
  const result = calculateCharts(fixture);
  assert.deepEqual(result.engineVersions, ENGINE_VERSIONS);
  assert.deepEqual(result.conventionProfiles, CONVENTION_PROFILES);
  assert.ok(result.bazi.pillars.year.ganZhi);
  assert.ok(result.bazi.pillars.month.ganZhi);
  assert.ok(result.bazi.pillars.day.ganZhi);
  assert.equal(result.ziwei.palaces.length, 12);
  assert.ok(result.ziwei.mingGongBranch);
  assert.ok(result.ziwei.fiveElementsBureau);
});

test("chart calculation is deterministic for the same civil birth input", () => {
  const first = calculateCharts(fixture);
  const second = calculateCharts(fixture);
  assert.deepEqual(first, second);
});

test("one chart engine failure does not discard the other engine result", () => {
  const result = calculateCharts(fixture, {
    baziCalculator() { throw new Error("synthetic BaZi failure"); },
    ziweiCalculator() { return { palaces: [{ name: "synthetic palace" }] }; }
  });
  assert.deepEqual(result.engineStatus, { bazi: "failed", ziwei: "calculated" });
  assert.equal(result.bazi, null);
  assert.deepEqual(result.ziwei, { palaces: [{ name: "synthetic palace" }] });
  assert.deepEqual(result.engineVersions, ENGINE_VERSIONS);
  assert.deepEqual(result.conventionProfiles, CONVENTION_PROFILES);
});

test("both chart engine failures are recorded independently without throwing", () => {
  const result = calculateCharts(fixture, {
    baziCalculator() { throw new Error("synthetic BaZi failure"); },
    ziweiCalculator() { throw new Error("synthetic Zi Wei failure"); }
  });
  assert.deepEqual(result.engineStatus, { bazi: "failed", ziwei: "failed" });
  assert.equal(result.bazi, null);
  assert.equal(result.ziwei, null);
});

test("BaZi year and month pillars cross the independently documented 2024 Li Chun instant", () => {
  // Hong Kong Observatory: Li Chun 2024-02-04 16:27 HKT (UTC+08).
  // Equivalent Asia/Jakarta civil boundary: 15:27.
  // Independent boundary comparison: Wenbu/lunar-typescript gives Gui Mao / Yi Chou
  // at 16:27:00 HKT and Jia Chen / Bing Yin at 16:28:00 HKT.
  const before = calculateCharts({
    date: "2024-02-04", time: "15:26", timezone: "Asia/Jakarta",
    gender: "female", timeConfidence: "exact_record"
  });
  const after = calculateCharts({
    date: "2024-02-04", time: "15:28", timezone: "Asia/Jakarta",
    gender: "female", timeConfidence: "exact_record"
  });
  assert.equal(before.engineStatus.bazi, "calculated");
  assert.equal(after.engineStatus.bazi, "calculated");
  assert.equal(before.bazi.pillars.year.ganZhi, "癸卯");
  assert.equal(before.bazi.pillars.month.ganZhi, "乙丑");
  assert.equal(after.bazi.pillars.year.ganZhi, "甲辰");
  assert.equal(after.bazi.pillars.month.ganZhi, "丙寅");
});


test("Zi Wei engine produces a complete 12-palace chart for all 13 mapped time indices", () => {
  const times = [
    "00:30", "01:30", "03:30", "05:30", "07:30", "09:30", "11:30",
    "13:30", "15:30", "17:30", "19:30", "21:30", "23:30"
  ];
  for (const time of times) {
    const result = calculateCharts({
      date: "1991-10-18", time, timezone: "Asia/Jakarta",
      gender: "female", timeConfidence: "exact_record"
    });
    assert.equal(result.engineStatus.ziwei, "calculated", "Zi Wei should calculate for " + time);
    assert.equal(result.ziwei.palaces.length, 12, "12 palaces expected for " + time);
    assert.equal(new Set(result.ziwei.palaces.map((palace) => palace.index)).size, 12,
      "palace indices must be unique for " + time);
  }
});
