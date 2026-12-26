import test from "node:test";
import assert from "node:assert/strict";
import { encryptJson, decryptJson, createDeletionToken, hashDeletionToken } from "../lib/security.js";

test("AES-256-GCM encrypt/decrypt round trip works in local test mode", () => {
  const payload = { trait: "extraversion", score: 34, birth: { date: "1990-01-01" } };
  const encrypted = encryptJson(payload);
  assert.notEqual(encrypted.ciphertext, JSON.stringify(payload));
  assert.deepEqual(decryptJson(encrypted), payload);
});

test("deletion tokens are unique and represented only by a digest in storage", () => {
  const one = createDeletionToken();
  const two = createDeletionToken();
  assert.notEqual(one, two);
  assert.equal(hashDeletionToken(one).length, 64);
  assert.notEqual(hashDeletionToken(one), one);
});


test("encryption key rejects malformed hex instead of silently truncating it", () => {
  const previous = process.env.DATA_ENCRYPTION_KEY_HEX;
  process.env.DATA_ENCRYPTION_KEY_HEX = "g".repeat(64);
  try {
    assert.throws(() => encryptJson({ test: true }), /exactly 64 hexadecimal characters/);
  } finally {
    if (previous === undefined) delete process.env.DATA_ENCRYPTION_KEY_HEX;
    else process.env.DATA_ENCRYPTION_KEY_HEX = previous;
  }
});
