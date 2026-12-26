import test from "node:test";
import assert from "node:assert/strict";
import items from "../public/items.json" with { type: "json" };
import {
  scorePersonality,
  INSTRUMENT_VERSION,
  SCORING_ENGINE_VERSION,
  INSTRUMENT_SOURCE
} from "../lib/personality.js";

const EXPECTED_REVERSE_IDS = {
  extraversion: [6, 16, 26, 36, 46],
  agreeableness: [2, 12, 22, 32],
  conscientiousness: [8, 18, 28, 38],
  emotionalStability: [4, 14, 24, 29, 34, 39, 44, 49],
  intellect: [10, 20, 30]
};

test("personality instrument metadata is explicitly versioned and sourced", () => {
  assert.equal(INSTRUMENT_VERSION, "IPIP-BFM-50-ID-v1");
  assert.equal(SCORING_ENGINE_VERSION, "BZI-IPIP-BFM50-SUM-1");
  assert.equal(INSTRUMENT_SOURCE, "https://ipip.ori.org/IndonesianBFM.htm");
});

test("IPIP-BFM-50 has 50 unique items, ten per trait, with verified reverse keys", () => {
  assert.equal(items.length, 50);
  assert.equal(new Set(items.map((item) => item.id)).size, 50);
  const counts = {};
  for (const trait of Object.keys(EXPECTED_REVERSE_IDS)) counts[trait] = 0;
  for (const item of items) {
    assert.ok(Object.hasOwn(counts, item.trait), `Unknown trait: ${item.trait}`);
    counts[item.trait] += 1;
  }
  for (const [trait, expectedCount] of Object.entries(counts)) assert.equal(expectedCount, 10);

  for (const [trait, ids] of Object.entries(EXPECTED_REVERSE_IDS)) {
    const actual = items.filter((item) => item.trait === trait && item.reverse).map((item) => item.id);
    assert.deepEqual(actual, ids);
  }
});

test("reverse scoring and trait-specific minimum scores follow the official item keys", () => {
  const answers = Object.fromEntries(items.map((item) => [String(item.id), 1]));
  const result = scorePersonality(answers);
  const expected = {
    extraversion: 30,
    agreeableness: 26,
    conscientiousness: 26,
    emotionalStability: 42,
    intellect: 22
  };
  for (const [trait, rawScore] of Object.entries(expected)) {
    assert.equal(result.scores[trait].rawScore, rawScore);
    assert.equal(result.scores[trait].minScore, 10);
    assert.equal(result.scores[trait].maxScore, 50);
  }
});

test("score validation rejects unknown IDs, strings, and boolean coercion", () => {
  const answers = Object.fromEntries(items.map((item) => [String(item.id), 3]));
  const extra = { ...answers, 51: 3 };
  assert.throws(() => scorePersonality(extra), /ID tambahan/);
  const withString = { ...answers, 1: "3" };
  assert.throws(() => scorePersonality(withString), /1 sampai 5/);
  const withBoolean = { ...answers, 1: true };
  assert.throws(() => scorePersonality(withBoolean), /1 sampai 5/);
});
