import { createHash, timingSafeEqual } from "node:crypto";
import { hashDeletionToken } from "./security.js";

export function createParticipantToken() {
  return cryptoRandomToken();
}

function cryptoRandomToken() {
  return Buffer.from(globalThis.crypto.getRandomValues(new Uint8Array(32))).toString("base64url");
}

export function hashParticipantToken(token) {
  return hashDeletionToken("participant:" + token);
}

export function hashResumeToken(token) {
  return hashDeletionToken("resume:" + token);
}

export function hashRateLimitIdentity(identity) {
  return hashDeletionToken("rate-limit:" + identity);
}

export function hashAdminToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

export function verifyAdminToken(token) {
  if (typeof token !== "string" || token.length < 32 || token.length > 512) return null;
  const candidate = Buffer.from(hashAdminToken(token), "hex");
  for (const role of ["owner", "privacy", "ops"]) {
    const configured = process.env[`ADMIN_${role.toUpperCase()}_TOKEN_SHA256`];
    if (!configured || !/^[a-f0-9]{64}$/i.test(configured)) continue;
    const expected = Buffer.from(configured, "hex");
    if (candidate.length === expected.length && timingSafeEqual(candidate, expected)) return role;
  }
  return null;
}
