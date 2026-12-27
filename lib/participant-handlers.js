import { randomUUID } from "node:crypto";
import { scorePersonality, INSTRUMENT_VERSION } from "./personality.js";
import { calculateCharts } from "./engines.js";
import { validateAssessmentBody } from "./validation.js";
import { encryptJson, decryptJson, createDeletionToken, hashDeletionToken } from "./security.js";
import {
  createDraft, updateDraftByToken, recoverDraftAndRotate, deleteDraftByToken, getSupportTicket,
  getSubmissionByAccessHash, replaceSubmissionByAccessHash, deleteSubmissionByAccessHash,
  consumeRateLimit, saveSupportTicket, listSupportTickets, updateSupportTicket,
  recordAuditEvent, getOperationalSummary
} from "./db.js";
import {
  createParticipantToken, hashParticipantToken, hashResumeToken,
  hashRateLimitIdentity, verifyAdminToken
} from "./participant-security.js";
import { logSafeEvent } from "./observability.js";
import { getTrustedClientIdentity } from "./request-identity.js";

const DRAFT_TTL_HOURS = 24;
const SUPPORT_TTL_DAYS = 30;
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; base-uri 'none'"
};

function send(res, status, body, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(key, value);
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(JSON.stringify(body));
}

function parseBody(req) {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Format JSON tidak valid.");
  if (Buffer.byteLength(JSON.stringify(body), "utf8") > 96 * 1024) {
    const error = new Error("Request terlalu besar."); error.statusCode = 413; throw error;
  }
  return body;
}

function sameOrigin(req) {
  const host = req.headers?.host;
  const origin = req.headers?.origin;
  if (!host) return false;
  if (!origin) return process.env.NODE_ENV !== "production";
  try { return new URL(origin).host.toLowerCase() === String(host).toLowerCase(); } catch { return false; }
}

async function rateLimit(req, res, route, limit, windowSeconds) {
  // req.ip is supplied by the hosting adapter; never trust a caller-provided X-Forwarded-For value.
  const identity = getTrustedClientIdentity(req);
  if (!identity) {
    send(res, 503, { error: "Kontrol keamanan request belum siap pada runtime ini." });
    return false;
  }
  try {
    const result = await consumeRateLimit({
      keyHash: hashRateLimitIdentity(identity), route, limit, windowSeconds
    });
    if (!result.allowed) {
      const retry = Math.max(1, Math.ceil((result.resetAt - Date.now()) / 1000));
      send(res, 429, { error: "Terlalu banyak permintaan. Coba kembali setelah jeda." }, { "Retry-After": String(retry) });
      return false;
    }
    return true;
  } catch {
    send(res, 503, { error: "Kontrol pembatasan request sedang tidak tersedia." });
    return false;
  }
}

function validAnswers(answers, allowPartial = false) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return false;
  const entries = Object.entries(answers);
  if ((!allowPartial && entries.length !== 50) || entries.length > 50) return false;
  return entries.every(([id, value]) => /^(?:[1-9]|[1-4][0-9]|50)$/.test(id) && Number.isInteger(value) && value >= 1 && value <= 5);
}

function tokenValue(value) {
  return typeof value === "string" && /^[A-Za-z0-9_-]{32,100}$/.test(value);
}

export async function handleDraft(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
  if (!sameOrigin(req)) return send(res, 403, { error: "Origin tidak diizinkan." });
  if (!(await rateLimit(req, res, "draft", 20, 60))) return;
  let body;
  try { body = parseBody(req); } catch (error) { return send(res, error.statusCode || 400, { error: error.message }); }

  try {
    if (body.action === "create") {
      if (body.draftConsent !== true || body.adultConfirmed !== true || body.personalityConsent !== true) {
        return send(res, 400, { error: "Persetujuan penyimpanan draft harus dipilih secara terpisah." });
      }
      if (!validAnswers(body.answers || {}, true)) return send(res, 400, { error: "Struktur jawaban draft tidak valid." });
      const draftId = randomUUID();
      const resumeToken = createDeletionToken();
      const expiresAt = new Date(Date.now() + DRAFT_TTL_HOURS * 3600000).toISOString();
      const encrypted = encryptJson({
        schema: "BZI-DRAFT-V1", answers: body.answers || {}, page: Number.isInteger(body.page) ? Math.max(0, Math.min(9, body.page)) : 0,
        chartConsent: body.chartConsent === true, birthData: null, savedAt: new Date().toISOString()
      });
      await createDraft({
        draftId, expiresAt, consentVersion: "BZI-BETA-DRAFT-2026-12-27-v1",
        ...encrypted, resumeTokenHash: hashResumeToken(resumeToken)
      });
      await recordAuditEvent({ eventType: "draft_created", actorType: "participant", targetType: "draft" });
      return send(res, 201, { resumeToken, expiresAt, retentionHours: DRAFT_TTL_HOURS });
    }

    if (!tokenValue(body.resumeToken)) return send(res, 400, { error: "Kode pemulihan tidak valid." });
    const oldHash = hashResumeToken(body.resumeToken);
    if (body.action === "recover") {
      const nextToken = createDeletionToken();
      const record = await recoverDraftAndRotate(oldHash, hashResumeToken(nextToken));
      if (!record) return send(res, 404, { error: "Draft tidak tersedia atau masa berlakunya habis." });
      const payload = decryptJson(record);
      await recordAuditEvent({ eventType: "draft_recovered", actorType: "participant", targetType: "draft" });
      return send(res, 200, { resumeToken: nextToken, expiresAt: record.expiresAt, draft: payload });
    }
    if (body.action === "save") {
      if (!validAnswers(body.answers || {}, true)) return send(res, 400, { error: "Struktur jawaban draft tidak valid." });
      const expiresAt = new Date(Date.now() + DRAFT_TTL_HOURS * 3600000).toISOString();
      let birthData = null;
      if (body.birthData !== undefined && body.birthData !== null) {
        if (body.chartConsent !== true || !validAnswers(body.answers || {}, false)) {
          return send(res, 400, { error: "Data kelahiran draft hanya dapat disimpan setelah seluruh jawaban lengkap dan persetujuan chart aktif." });
        }
        const validated = validateAssessmentBody({
          adultConfirmed: true, personalityConsent: true, instrumentVersion: INSTRUMENT_VERSION,
          answers: body.answers, birthChartConsent: true, birthData: body.birthData
        });
        birthData = validated.birthData;
      }
      const encrypted = encryptJson({
        schema: "BZI-DRAFT-V1", answers: body.answers || {}, page: Number.isInteger(body.page) ? Math.max(0, Math.min(9, body.page)) : 0,
        chartConsent: body.chartConsent === true, birthData, savedAt: new Date().toISOString()
      });
      const saved = await updateDraftByToken(oldHash, { ...encrypted, expiresAt });
      if (!saved) return send(res, 404, { error: "Draft tidak tersedia atau kode pemulihan telah digunakan." });
      return send(res, 200, { resumeToken: body.resumeToken, expiresAt });
    }
    if (body.action === "delete") {
      const deleted = await deleteDraftByToken(oldHash);
      if (deleted) await recordAuditEvent({ eventType: "draft_deleted", actorType: "participant", targetType: "draft" });
      return send(res, 200, { deleted });
    }
    return send(res, 400, { error: "Aksi draft tidak dikenal." });
  } catch {
    return send(res, 503, { error: "Layanan draft terenkripsi belum tersedia." });
  }
}

export async function handleParticipantRights(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
  if (!sameOrigin(req)) return send(res, 403, { error: "Origin tidak diizinkan." });
  if (!(await rateLimit(req, res, "participant-rights", 12, 60))) return;
  let body;
  try { body = parseBody(req); } catch (error) { return send(res, error.statusCode || 400, { error: error.message }); }
  if (!tokenValue(body.accessToken)) return send(res, 400, { error: "Kode akses peserta tidak valid." });
  try {
    const tokenHash = hashParticipantToken(body.accessToken);
    if (body.action === "withdraw" || body.action === "delete") {
      const deleted = await deleteSubmissionByAccessHash(tokenHash);
      if (deleted) await recordAuditEvent({ eventType: body.action === "withdraw" ? "participant_withdrawn" : "participant_deleted", actorType: "participant", targetType: "submission" });
      return send(res, 200, { deleted });
    }
    const record = await getSubmissionByAccessHash(tokenHash);
    if (!record) return send(res, 404, { error: "Catatan tidak tersedia atau kode akses tidak valid." });
    if (body.action === "access" || body.action === "export") {
      const payload = decryptJson(record);
      await recordAuditEvent({ eventType: "participant_access_exported", actorType: "participant", targetType: "submission" });
      return send(res, 200, {
        format: "BZI-PARTICIPANT-EXPORT-V1",
        expiresAt: record.expiresAt,
        consentVersion: record.consentVersion,
        instrumentVersion: record.instrumentVersion,
        record: payload
      });
    }
    if (body.action === "correct") {
      const old = decryptJson(record);
      const answers = body.correction?.answers || old.answers;
      if (!validAnswers(answers, false)) return send(res, 400, { error: "Koreksi harus menyertakan 50 jawaban valid." });
      const birthData = Object.prototype.hasOwnProperty.call(body.correction || {}, "birthData")
        ? body.correction.birthData : old.birthData;
      const validated = validateAssessmentBody({
        adultConfirmed: true, personalityConsent: true, instrumentVersion: INSTRUMENT_VERSION,
        answers, birthChartConsent: Boolean(old.birthChartConsent), birthData
      });
      const personality = scorePersonality(validated.answers);
      const charts = validated.birthChartConsent ? calculateCharts(validated.birthData) : null;
      const chartEngineStatus = charts?.engineStatus || { bazi: "not_requested", ziwei: "not_requested" };
      const chartStatus = !charts ? "not_requested" :
        Object.values(chartEngineStatus).every((s) => s === "calculated") ? "calculated" : "failed";
      const updatedPayload = {
        ...old, answers: validated.answers, personality,
        birthData: validated.birthData, charts, chartStatus, chartEngineStatus,
        correctedAt: new Date().toISOString(), correctionVersion: Number(old.correctionVersion || 0) + 1
      };
      const encrypted = encryptJson(updatedPayload);
      const replaced = await replaceSubmissionByAccessHash(tokenHash, {
        ...encrypted, consentVersion: record.consentVersion, instrumentVersion: INSTRUMENT_VERSION,
        chartStatus
      });
      if (!replaced) return send(res, 409, { error: "Catatan berubah atau tidak tersedia. Muat ulang akses peserta." });
      await recordAuditEvent({ eventType: "participant_record_corrected", actorType: "participant", targetType: "submission" });
      return send(res, 200, { corrected: true, correctionVersion: updatedPayload.correctionVersion });
    }
    return send(res, 400, { error: "Aksi hak peserta tidak dikenal." });
  } catch {
    logSafeEvent("participant_rights_failed", "storage_or_processing", 503);
    return send(res, 503, { error: "Permintaan hak data belum dapat diproses." });
  }
}

export async function handleSupport(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
  if (!sameOrigin(req)) return send(res, 403, { error: "Origin tidak diizinkan." });
  if (!(await rateLimit(req, res, "support", 5, 3600))) return;
  let body;
  try { body = parseBody(req); } catch (error) { return send(res, error.statusCode || 400, { error: error.message }); }
  const categories = new Set(["technical", "privacy", "access", "correction", "withdrawal"]);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  if (!categories.has(body.category) || message.length < 10 || message.length > 2000 || contact.length > 254 || (contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact))) {
    return send(res, 400, { error: "Kategori, pesan (10–2.000 karakter), atau kontak tidak valid." });
  }
  if (/\b(token|password|secret|birth.?data|jawaban mentah)\s*[:=]/i.test(message)) {
    return send(res, 400, { error: "Jangan masukkan token, kata sandi, data kelahiran atau jawaban tes dalam pesan bantuan." });
  }
  try {
    const ticketId = randomUUID();
    const encrypted = encryptJson({ message, contact: contact || null, submittedAt: new Date().toISOString() });
    await saveSupportTicket({
      ticketId, category: body.category,
      expiresAt: new Date(Date.now() + SUPPORT_TTL_DAYS * 86400000).toISOString(),
      ...encrypted
    });
    await recordAuditEvent({ eventType: "support_ticket_created", actorType: "participant", targetType: "support_ticket" });
    return send(res, 201, { ticketReference: ticketId, message: "Permintaan diterima. Simpan nomor referensi ini." });
  } catch {
    logSafeEvent("support_failed", "storage_or_encryption", 503);
    return send(res, 503, { error: "Kanal bantuan belum tersedia. Coba kembali nanti." });
  }
}

export async function handleAdmin(req, res) {
  const authorization = req.headers?.authorization || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!sameOrigin(req)) return send(res, 403, { error: "Origin tidak diizinkan." });
  if (!(await rateLimit(req, res, "admin", 30, 60))) return;
  const role = verifyAdminToken(match?.[1]);
  if (!role) {
    logSafeEvent("admin_denied", "unauthorized", 401);
    await recordAuditEvent({ eventType: "admin_access_denied", actorType: "admin", targetType: "admin_api", outcome: "denied" }).catch(() => {});
    return send(res, 401, { error: "Unauthorized." });
  }
  if (req.method === "GET" && req.query?.view === "summary") {
    if (!["owner", "ops"].includes(role)) return send(res, 403, { error: "Forbidden." });
    const summary = await getOperationalSummary();
    await recordAuditEvent({ eventType: "admin_summary_viewed", actorType: "admin", actorRole: role, targetType: "operations" });
    return send(res, 200, { role, summary });
  }
  if (req.method === "GET" && req.query?.view === "support") {
    if (!["owner", "privacy"].includes(role)) return send(res, 403, { error: "Forbidden." });
    const tickets = await listSupportTickets();
    await recordAuditEvent({ eventType: "admin_support_list_viewed", actorType: "admin", actorRole: role, targetType: "support" });
    return send(res, 200, { role, tickets });
  }
  if (req.method === "GET" && req.query?.view === "ticket") {
    if (!["owner", "privacy"].includes(role)) return send(res, 403, { error: "Forbidden." });
    const ticketId = typeof req.query?.id === "string" ? req.query.id : "";
    if (!/^[0-9a-f-]{36}$/i.test(ticketId)) return send(res, 400, { error: "Referensi tiket tidak valid." });
    const ticket = await getSupportTicket(ticketId);
    if (!ticket) return send(res, 404, { error: "Tiket tidak tersedia." });
    const payload = decryptJson(ticket);
    await recordAuditEvent({ eventType: "admin_support_ticket_read", actorType: "admin", actorRole: role, targetType: "support_ticket" });
    return send(res, 200, { ticket: { ticketId, category: ticket.category, status: ticket.status, createdAt: ticket.createdAt, ...payload } });
  }
  if (req.method === "POST" && req.query?.view === "support") {
    if (!["owner", "privacy"].includes(role)) return send(res, 403, { error: "Forbidden." });
    let body;
    try { body = parseBody(req); } catch (error) { return send(res, error.statusCode || 400, { error: error.message }); }
    const allowed = new Set(["open", "in_progress", "resolved", "closed"]);
    if (typeof body.ticketId !== "string" || !allowed.has(body.status)) return send(res, 400, { error: "Perubahan status tidak valid." });
    const updated = await updateSupportTicket(body.ticketId, body.status);
    await recordAuditEvent({ eventType: "admin_support_status_changed", actorType: "admin", actorRole: role, targetType: "support_ticket", outcome: updated ? "success" : "failed" });
    return send(res, updated ? 200 : 404, { updated });
  }
  return send(res, 404, { error: "Not found." });
}
