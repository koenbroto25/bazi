import { randomUUID } from "node:crypto";
import { scorePersonality, INSTRUMENT_VERSION } from "./personality.js";
import { buildSubmissionPayload } from "./submission-payload.js";
import { validateAssessmentBody } from "./validation.js";
import { calculateCharts, ENGINE_VERSIONS, CONVENTION_PROFILES } from "./engines.js";
import { createDeletionToken, encryptJson, hashDeletionToken } from "./security.js";
import { deleteExpiredSubmissions, deleteExpiredDrafts, deleteExpiredRateLimits, deleteOldAuditEvents, deleteSubmissionByToken, getStorageMode, getSchemaReadiness, saveSubmission } from "./db.js";
import { createParticipantToken, hashParticipantToken, hashRateLimitIdentity } from "./participant-security.js";
import { consumeRateLimit, recordAuditEvent } from "./db.js";
import { logSafeEvent } from "./observability.js";
import { getTrustedClientIdentity } from "./request-identity.js";

const BETA_RETENTION_DAYS = 30;

export function isPersistentSecurityConfigurationReady(env = process.env) {
  const encryptionKey = env.DATA_ENCRYPTION_KEY_HEX || "";
  const deletionSecret = env.DELETE_TOKEN_HMAC_SECRET || "";
  const participantSecret = env.PARTICIPANT_TOKEN_HMAC_SECRET || "";
  const cronSecret = env.CRON_SECRET || "";
  return /^[0-9a-f]{64}$/i.test(encryptionKey) &&
    Buffer.byteLength(deletionSecret, "utf8") >= 32 &&
    Buffer.byteLength(participantSecret, "utf8") >= 32 &&
    Buffer.byteLength(cronSecret, "utf8") >= 32;
}
const MAX_REQUEST_BODY_BYTES = 96 * 1024;

class RequestInputError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

function hasJsonContentType(req) {
  return /^application\/json(?:\s*;|$)/i.test(String(req.headers?.["content-type"] || "").trim());
}
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; base-uri 'none'"
};

function sendJson(res, status, body, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(name, value);
  for (const [name, value] of Object.entries(extraHeaders)) res.setHeader(name, value);
  res.end(JSON.stringify(body));
}


async function enforceRateLimit(req, res, route, limit, windowSeconds) {
  const identity = getTrustedClientIdentity(req);
  if (!identity) {
    sendJson(res, 503, { error: "Kontrol keamanan request belum siap pada runtime ini." });
    return false;
  }
  try {
    const result = await consumeRateLimit({
      keyHash: hashRateLimitIdentity(identity), route, limit, windowSeconds
    });
    if (!result.allowed) {
      const retry = Math.max(1, Math.ceil((result.resetAt - Date.now()) / 1000));
      logSafeEvent("rate_limit_blocked", route, 429);
      sendJson(res, 429, { error: "Terlalu banyak permintaan. Coba kembali setelah jeda." }, { "Retry-After": String(retry) });
      return false;
    }
    return true;
  } catch {
    logSafeEvent("rate_limit_backend_failed", route, 503);
    sendJson(res, 503, { error: "Kontrol pembatasan request sedang tidak tersedia." });
    return false;
  }
}

function checkSameOrigin(req) {
  const origin = req.headers?.origin;
  const host = req.headers?.host;
  if (typeof host !== "string" || !host.trim()) return false;
  // Local test clients may omit Origin. Production browser writes must prove same-origin.
  if (!origin) return process.env.NODE_ENV !== "production";
  try {
    const parsed = new URL(origin);
    return ["http:", "https:"].includes(parsed.protocol) &&
      parsed.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

function readBody(req) {
  if (req.body && typeof req.body === "object") {
    let serialized;
    try { serialized = JSON.stringify(req.body); } catch {
      throw new RequestInputError(400, "Format JSON tidak valid.");
    }
    if (Buffer.byteLength(serialized, "utf8") > MAX_REQUEST_BODY_BYTES) {
      throw new RequestInputError(413, "Request terlalu besar.");
    }
    return Promise.resolve(req.body);
  }
  if (typeof req.body === "string") {
    if (Buffer.byteLength(req.body, "utf8") > MAX_REQUEST_BODY_BYTES) {
      throw new RequestInputError(413, "Request terlalu besar.");
    }
    try { return Promise.resolve(JSON.parse(req.body)); } catch {
      return Promise.reject(new RequestInputError(400, "Format JSON tidak valid."));
    }
  }
  return Promise.reject(new RequestInputError(400, "Request body tidak ditemukan."));
}

function errorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export async function handleHealth(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed." });
  const persistence = getStorageMode();
  let schema = { participantOperationsReady: false };
  try { schema = await getSchemaReadiness(); } catch { /* report not-ready without exposing database errors */ }
  const securityConfigurationReady = persistence === "memory" || isPersistentSecurityConfigurationReady();
  const ready = persistence === "memory" || (
    persistence === "neon" && schema.participantOperationsReady && securityConfigurationReady
  );
  return sendJson(res, 200, {
    status: "ok",
    readiness: ready ? "ready" : "not_ready",
    app: "bazi-intelligence-beta",
    persistence,
    schema,
    securityConfiguration: securityConfigurationReady ? "ready" : "not_ready",
    engines: ENGINE_VERSIONS,
    conventions: CONVENTION_PROFILES
  });
}

export async function handleAssessment(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!checkSameOrigin(req)) return sendJson(res, 403, { error: "Origin tidak diizinkan." });
  if (getStorageMode() === "unavailable") return sendJson(res, 503, { error: "Penyimpanan belum dikonfigurasi. Tidak ada data yang disimpan." });
  if (!(await enforceRateLimit(req, res, "assessment", 5, 3600))) return;
  if (!hasJsonContentType(req)) return sendJson(res, 415, { error: "Content-Type harus application/json." });

  let submission;
  try {
    const body = await readBody(req);
    submission = validateAssessmentBody(body);
  } catch (error) {
    const status = error instanceof RequestInputError ? error.statusCode : 400;
    return sendJson(res, status, { error: errorMessage(error, "Data yang dikirim tidak valid.") });
  }

  if (getStorageMode() === "unavailable") {
    return sendJson(res, 503, {
      error: "Penyimpanan belum dikonfigurasi. Tidak ada data yang disimpan."
    });
  }

  let stage = "calculation";
  try {
    const personality = scorePersonality(submission.answers);

    let charts = null;
    let chartStatus = "not_requested";
    let chartEngineStatus = { bazi: "not_requested", ziwei: "not_requested" };
    if (submission.birthChartConsent && submission.birthData) {
      charts = calculateCharts(submission.birthData);
      chartEngineStatus = charts.engineStatus;
      chartStatus = Object.values(chartEngineStatus).every((status) => status === "calculated")
        ? "calculated"
        : "failed";
    }

    const participantId = randomUUID();
    stage = "credentials";
    const deletionToken = createDeletionToken();
    const deletionTokenHash = hashDeletionToken(deletionToken);
    const accessToken = createParticipantToken();
    const accessTokenHash = hashParticipantToken(accessToken);
    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + BETA_RETENTION_DAYS * 24 * 60 * 60 * 1000);
    const payload = buildSubmissionPayload({
      participantId,
      createdAt,
      expiresAt,
      instrumentVersion: INSTRUMENT_VERSION,
      answers: submission.answers,
      personality,
      birthChartConsent: submission.birthChartConsent,
      birthData: submission.birthData,
      charts,
      chartStatus,
      chartEngineStatus
    });

    stage = "encryption";
    const encrypted = encryptJson(payload);

    stage = "persistence";
    await saveSubmission({
      participantId,
      expiresAt: expiresAt.toISOString(),
      consentVersion: submission.consentVersion,
      instrumentVersion: INSTRUMENT_VERSION,
      chartStatus,
      cryptoVersion: encrypted.cryptoVersion,
      ciphertext: encrypted.ciphertext,
      iv: encrypted.iv,
      authTag: encrypted.authTag,
      deletionTokenHash,
      accessTokenHash
    });

    await recordAuditEvent({ eventType: "assessment_created", actorType: "participant", targetType: "submission" }).catch(() => {});

    // Return only the participant-facing calculation outputs. Answers and birth details
    // remain in the encrypted payload and are never echoed by the API.
    return sendJson(res, 201, {
      participantId,
      deletionToken,
      accessToken,
      retentionDays: BETA_RETENTION_DAYS,
      chartStatus,
      chartEngineStatus,
      timeBoundarySensitive: charts?.timeQuality?.boundarySensitive ?? false,
      chartResults: charts ? {
        featureSchemaVersion: charts.featureSchemaVersion,
        engineVersions: charts.engineVersions,
        conventionProfiles: charts.conventionProfiles,
        timeQuality: charts.timeQuality,
        engineStatus: charts.engineStatus,
        bazi: charts.bazi,
        ziwei: charts.ziwei
      } : null,
      personality
    });
  } catch {
    const status = stage === "credentials" || stage === "encryption" || stage === "persistence" ? 503 : 500;
    logSafeEvent("assessment_failed", stage, status);
    return sendJson(res, status, {
      error: status === 503
        ? "Layanan penyimpanan atau keamanan sedang tidak tersedia. Tidak ada hasil yang tersimpan."
        : "Perhitungan tidak dapat diselesaikan. Silakan coba kembali."
    });
  }
}

export async function handleDelete(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!checkSameOrigin(req)) return sendJson(res, 403, { error: "Origin tidak diizinkan." });
  if (getStorageMode() === "unavailable") return sendJson(res, 503, { error: "Layanan penghapusan belum tersedia." });
  if (!(await enforceRateLimit(req, res, "delete", 10, 3600))) return;
  if (!hasJsonContentType(req)) return sendJson(res, 415, { error: "Content-Type harus application/json." });

  let token;
  try {
    const body = await readBody(req);
    if (typeof body.token !== "string" || body.token.length < 20 || body.token.length > 100) {
      return sendJson(res, 400, { error: "Token penghapusan tidak valid." });
    }
    token = body.token;
  } catch (error) {
    const status = error instanceof RequestInputError ? error.statusCode : 400;
    return sendJson(res, status, { error: errorMessage(error, "Permintaan penghapusan tidak valid.") });
  }

  if (getStorageMode() === "unavailable") {
    return sendJson(res, 503, { error: "Layanan penghapusan belum tersedia." });
  }
  try {
    const deleted = await deleteSubmissionByToken(hashDeletionToken(token));
    if (deleted) await recordAuditEvent({ eventType: "participant_deleted", actorType: "participant", targetType: "submission" }).catch(() => {});
    return sendJson(res, 200, { deleted });
  } catch {
    logSafeEvent("delete_failed", "storage", 503);
    return sendJson(res, 503, { error: "Layanan penghapusan sedang tidak tersedia. Silakan coba kembali." });
  }
}

export async function handleCleanup(req, res) {
  // Vercel Cron calls the endpoint with GET; POST remains available for controlled local checks.
  if (req.method !== "GET" && req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  const secret = process.env.CRON_SECRET;
  const authorization = req.headers?.authorization;
  if (!secret || authorization !== `Bearer ${secret}`) return sendJson(res, 401, { error: "Unauthorized." });
  try {
    const result = await deleteExpiredSubmissions();
    const draftsDeleted = await deleteExpiredDrafts();
    const rateLimitBucketsDeleted = await deleteExpiredRateLimits();
    const auditEventsDeleted = await deleteOldAuditEvents();
    return sendJson(res, 200, { status: "ok", ...result, draftsDeleted, rateLimitBucketsDeleted, auditEventsDeleted });
  } catch {
    logSafeEvent("cleanup_failed", "storage", 503);
    return sendJson(res, 503, { error: "Cleanup belum tersedia." });
  }
}
