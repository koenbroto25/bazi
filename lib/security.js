import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes
} from "node:crypto";

let ephemeralEncryptionKey;
let ephemeralDeleteSecret;

function readSecret(name, expectedBytes, devFallback) {
  const value = process.env[name];
  if (value) {
    if (!new RegExp(`^[0-9a-fA-F]{${expectedBytes * 2}}}import {
  createCipheriv,
  createDecipheriv,
  createHash,
  createHmac,
  randomBytes
} from "node:crypto";

let ephemeralEncryptionKey;
let ephemeralDeleteSecret;

function readSecret(name, expectedBytes, devFallback) {
  const value = process.env[name];
).test(value)) {
      throw new Error(`${name} must be exactly ${expectedBytes * 2} hexadecimal characters.`);
    }
    return Buffer.from(value, "hex");
  }
  if (process.env.NODE_ENV === "production") throw new Error(`${name} is not configured.`);
  return devFallback();
}

function getEncryptionKey() {
  return readSecret("DATA_ENCRYPTION_KEY_HEX", 32, () => {
    ephemeralEncryptionKey ??= randomBytes(32);
    return ephemeralEncryptionKey;
  });
}

function getDeleteSecret() {
  const value = process.env.DELETE_TOKEN_HMAC_SECRET;
  if (value) {
    const key = Buffer.from(value, "utf8");
    if (key.length < 32) throw new Error("DELETE_TOKEN_HMAC_SECRET must contain at least 32 bytes.");
    return key;
  }
  if (process.env.NODE_ENV === "production") throw new Error("DELETE_TOKEN_HMAC_SECRET is not configured.");
  ephemeralDeleteSecret ??= randomBytes(32);
  return ephemeralDeleteSecret;
}

export function encryptJson(payload) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const ciphertext = Buffer.concat([
    cipher.update(JSON.stringify(payload), "utf8"),
    cipher.final()
  ]);
  return {
    cryptoVersion: "AES-256-GCM-v1",
    ciphertext: ciphertext.toString("base64"),
    iv: iv.toString("base64"),
    authTag: cipher.getAuthTag().toString("base64")
  };
}

export function decryptJson(record) {
  if (record.cryptoVersion !== "AES-256-GCM-v1") throw new Error("Unsupported encrypted payload version.");
  const decipher = createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(record.iv, "base64")
  );
  decipher.setAuthTag(Buffer.from(record.authTag, "base64"));
  const clear = Buffer.concat([
    decipher.update(Buffer.from(record.ciphertext, "base64")),
    decipher.final()
  ]);
  return JSON.parse(clear.toString("utf8"));
}

export function createDeletionToken() {
  return randomBytes(24).toString("base64url");
}

export function hashDeletionToken(token) {
  return createHmac("sha256", getDeleteSecret()).update(token).digest("hex");
}

export function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}
