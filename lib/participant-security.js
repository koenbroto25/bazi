import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

let ephemeralParticipantSecret;

function getParticipantSecret() {
  const value = process.env.PARTICIPANT_TOKEN_HMAC_SECRET;
  if (value) {
    const key = Buffer.from(value, "utf8");
    if (key.length < 32) throw new Error("PARTICIPANT_TOKEN_HMAC_SECRET must contain at least 32 bytes.");
    return key;
  }
  if (process.env.NODE_ENV === "production") throw new Error("PARTICIPANT_TOKEN_HMAC_SECRET is not configured.");
  ephemeralParticipantSecret ??= randomBytes(48);
  return ephemeralParticipantSecret;
}

export function createParticipantToken() {
  return randomBytes(32).toString("base64url");
}

function scopedHash(scope, value) {
  return createHmac("sha256", getParticipantSecret()).update(scope + ":" + value).digest("hex");
}

export function hashParticipantToken(token) {
  return scopedHash("participant", token);
}

export function hashResumeToken(token) {
  return scopedHash("resume", token);
}

export function hashRateLimitIdentity(identity) {
  return scopedHash("rate-limit", identity);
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
