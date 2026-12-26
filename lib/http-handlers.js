import { randomUUID } from "node:crypto";
import { scorePersonality, INSTRUMENT_VERSION } from "./personality.js";
import { buildSubmissionPayload } from "./submission-payload.js";
import { validateAssessmentBody } from "./validation.js";
import { calculateCharts, ENGINE_VERSIONS, CONVENTION_PROFILES } from "./engines.js";
import { createDeletionToken, encryptJson, hashDeletionToken } from "./security.js";
import { deleteExpiredSubmissions, deleteSubmissionByToken, getStorageMode, saveSubmission } from "./db.js";

const BETA_RETENTION_DAYS = 30;

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function checkSameOrigin(req) {
  const origin = req.headers?.origin;
  const host = req.headers?.host;
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function readBody(req) {
  if (req.body && typeof req.body === "object") return Promise.resolve(req.body);
  if (typeof req.body === "string") {
    try { return Promise.resolve(JSON.parse(req.body)); } catch { return Promise.reject(new Error("Format JSON tidak valid.")); }
  }
  return Promise.reject(new Error("Request body tidak ditemukan."));
}

export async function handleHealth(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed." });
  return sendJson(res, 200, {
    status: "ok",
    app: "bazi-intelligence-beta",
    persistence: getStorageMode(),
    engines: ENGINE_VERSIONS,
    conventions: CONVENTION_PROFILES
  });
}

export async function handleAssessment(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!checkSameOrigin(req)) return sendJson(res, 403, { error: "Origin tidak diizinkan." });

  try {
    const body = await readBody(req);
    const submission = validateAssessmentBody(body);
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

    if (getStorageMode() === "unavailable") {
      return sendJson(res, 503, {
        error: "Penyimpanan belum dikonfigurasi. Hasil tidak disimpan; hubungi pengelola beta."
      });
    }

    const participantId = randomUUID();
    const deletionToken = createDeletionToken();
    const deletionTokenHash = hashDeletionToken(deletionToken);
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
    const encrypted = encryptJson(payload);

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
      deletionTokenHash
    });

    return sendJson(res, 201, {
      participantId,
      deletionToken,
      retentionDays: BETA_RETENTION_DAYS,
      chartStatus,
      chartEngineStatus,
      timeBoundarySensitive: charts?.timeQuality?.boundarySensitive ?? false,
      personality
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Permintaan tidak dapat diproses.";
    const status = error instanceof RangeError || error instanceof TypeError ? 400 : 400;
    return sendJson(res, status, { error: message });
  }
}

export async function handleDelete(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!checkSameOrigin(req)) return sendJson(res, 403, { error: "Origin tidak diizinkan." });
  try {
    const body = await readBody(req);
    if (typeof body.token !== "string" || body.token.length < 20 || body.token.length > 100) {
      return sendJson(res, 400, { error: "Token penghapusan tidak valid." });
    }
    const deleted = await deleteSubmissionByToken(hashDeletionToken(body.token));
    return sendJson(res, 200, { deleted });
  } catch {
    return sendJson(res, 400, { error: "Permintaan penghapusan tidak dapat diproses." });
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
    return sendJson(res, 200, { status: "ok", ...result });
  } catch {
    return sendJson(res, 503, { error: "Cleanup belum tersedia." });
  }
}
