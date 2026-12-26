import test from "node:test";
import assert from "node:assert/strict";
import { scorePersonality, INSTRUMENT_VERSION } from "../lib/personality.js";

test("IPIP-BFM-50 scoring returns five raw 10-item dimensions", () => {
  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 1]));
  const result = scorePersonality(answers);
  assert.equal(result.instrumentVersion, INSTRUMENT_VERSION);
  assert.deepEqual(Object.keys(result.scores), [
    "extraversion", "agreeableness", "conscientiousness", "emotionalStability", "intellect"
  ]);
  assert.equal(result.scores.extraversion.rawScore, 30);
  assert.equal(result.scores.agreeableness.rawScore, 26);
  assert.equal(result.scores.conscientiousness.rawScore, 26);
  assert.equal(result.scores.emotionalStability.rawScore, 42);
  assert.equal(result.scores.intellect.rawScore, 22);
});

test("scoring rejects missing, duplicated or out-of-range answers", () => {
  assert.throws(() => scorePersonality({}), /50/);
  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3]));
  answers[10] = 6;
  assert.throws(() => scorePersonality(answers), /1 sampai 5/);
});

test("all-midpoint answers yield a neutral raw sum of 30 for each dimension", () => {
  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3]));
  const result = scorePersonality(answers);
  for (const score of Object.values(result.scores)) assert.equal(score.rawScore, 30);
});
