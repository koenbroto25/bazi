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
