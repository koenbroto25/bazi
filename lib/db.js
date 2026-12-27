import { neon } from "@neondatabase/serverless";

const localSubmissions = new Map();
const localDrafts = new Map();
const localSupportTickets = new Map();
const localAuditEvents = [];
const localRateLimits = new Map();
let sqlClient;

export function getStorageMode() {
  if (process.env.DATABASE_URL) return "neon";
  if (process.env.NODE_ENV !== "production" && process.env.ALLOW_IN_MEMORY_DEV === "true") return "memory";
  return "unavailable";
}

function getSql() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured.");
  sqlClient ??= neon(process.env.DATABASE_URL);
  return sqlClient;
}

export async function saveSubmission(record) {
  const mode = getStorageMode();
  if (mode === "memory") {
    localSubmissions.set(record.participantId, structuredClone(record));
    return { mode };
  }
  if (mode !== "neon") throw new Error("Persistent storage is not configured.");
  const sql = getSql();
  await sql`
    INSERT INTO beta_submissions (
      participant_id, expires_at, consent_version, instrument_version,
      chart_status, crypto_version, payload_ciphertext, payload_iv,
      payload_auth_tag, deletion_token_hash, access_token_hash
    ) VALUES (
      ${record.participantId}, ${record.expiresAt}, ${record.consentVersion},
      ${record.instrumentVersion}, ${record.chartStatus}, ${record.cryptoVersion},
      ${record.ciphertext}, ${record.iv}, ${record.authTag},
      ${record.deletionTokenHash}, ${record.accessTokenHash}
    )
  `;
  return { mode };
}

export async function getSubmissionByAccessHash(tokenHash) {
  if (getStorageMode() === "memory") {
    for (const record of localSubmissions.values()) {
      if (record.accessTokenHash === tokenHash && new Date(record.expiresAt).getTime() > Date.now()) {
        return structuredClone(record);
      }
    }
    return null;
  }
  const rows = await getSql()`
    SELECT participant_id, expires_at, consent_version, instrument_version,
      chart_status, crypto_version, payload_ciphertext, payload_iv, payload_auth_tag,
      deletion_token_hash, access_token_hash
    FROM beta_submissions
    WHERE access_token_hash = ${tokenHash} AND expires_at > NOW()
    LIMIT 1
  `;
  if (!rows.length) return null;
  const r = rows[0];
  return {
    participantId: r.participant_id, expiresAt: r.expires_at,
    consentVersion: r.consent_version, instrumentVersion: r.instrument_version,
    chartStatus: r.chart_status, cryptoVersion: r.crypto_version,
    ciphertext: r.payload_ciphertext, iv: r.payload_iv, authTag: r.payload_auth_tag,
    deletionTokenHash: r.deletion_token_hash, accessTokenHash: r.access_token_hash
  };
}

export async function replaceSubmissionByAccessHash(tokenHash, record) {
  if (getStorageMode() === "memory") {
    for (const [id, current] of localSubmissions.entries()) {
      if (current.accessTokenHash === tokenHash && new Date(current.expiresAt).getTime() > Date.now()) {
        localAuditEvents.push({ eventType: "participant_record_corrected", actorType: "participant", createdAt: new Date().toISOString() });
        localSubmissions.set(id, { ...current, ...structuredClone(record) });
        return true;
      }
    }
    return false;
  }
  const rows = await getSql()`
    WITH target AS (
      SELECT participant_id FROM beta_submissions
      WHERE access_token_hash = ${tokenHash} AND expires_at > NOW()
      FOR UPDATE
    ), archived AS (
      INSERT INTO beta_submission_versions (
        participant_id, consent_version, instrument_version, chart_status,
        crypto_version, payload_ciphertext, payload_iv, payload_auth_tag
      )
      SELECT s.participant_id, s.consent_version, s.instrument_version, s.chart_status,
        s.crypto_version, s.payload_ciphertext, s.payload_iv, s.payload_auth_tag
      FROM beta_submissions s JOIN target t USING (participant_id)
      RETURNING participant_id
    ), updated AS (
      UPDATE beta_submissions s SET
        consent_version = ${record.consentVersion},
        instrument_version = ${record.instrumentVersion},
        chart_status = ${record.chartStatus},
        crypto_version = ${record.cryptoVersion},
        payload_ciphertext = ${record.ciphertext},
        payload_iv = ${record.iv},
        payload_auth_tag = ${record.authTag},
        updated_at = NOW()
      FROM target t
      WHERE s.participant_id = t.participant_id
      RETURNING s.participant_id
    )
    SELECT participant_id FROM updated
  `;
  return rows.length > 0;
}

export async function deleteSubmissionByToken(tokenHash) {
  if (getStorageMode() === "memory") {
    for (const [participantId, record] of localSubmissions.entries()) {
      if (record.deletionTokenHash === tokenHash) {
        localSubmissions.delete(participantId);
        return true;
      }
    }
    return false;
  }
  const rows = await getSql()`
    WITH target AS (
      SELECT participant_id FROM beta_submissions WHERE deletion_token_hash = ${tokenHash}
    ), versions AS (
      DELETE FROM beta_submission_versions WHERE participant_id IN (SELECT participant_id FROM target)
    ), removed AS (
      DELETE FROM beta_submissions WHERE participant_id IN (SELECT participant_id FROM target)
      RETURNING participant_id
    )
    SELECT participant_id FROM removed
  `;
  return rows.length > 0;
}

export async function deleteSubmissionByAccessHash(tokenHash) {
  if (getStorageMode() === "memory") {
    for (const [id, record] of localSubmissions.entries()) {
      if (record.accessTokenHash === tokenHash) {
        localSubmissions.delete(id);
        return true;
      }
    }
    return false;
  }
  const rows = await getSql()`
    WITH target AS (
      SELECT participant_id FROM beta_submissions WHERE access_token_hash = ${tokenHash}
    ), versions AS (
      DELETE FROM beta_submission_versions WHERE participant_id IN (SELECT participant_id FROM target)
    ), removed AS (
      DELETE FROM beta_submissions WHERE participant_id IN (SELECT participant_id FROM target)
      RETURNING participant_id
    )
    SELECT participant_id FROM removed
  `;
  return rows.length > 0;
}

export async function createDraft(record) {
  if (getStorageMode() === "memory") {
    localDrafts.set(record.draftId, structuredClone(record));
    return true;
  }
  const rows = await getSql()`
    INSERT INTO beta_drafts (
      draft_id, expires_at, consent_version, crypto_version,
      payload_ciphertext, payload_iv, payload_auth_tag, resume_token_hash
    ) VALUES (
      ${record.draftId}, ${record.expiresAt}, ${record.consentVersion},
      ${record.cryptoVersion}, ${record.ciphertext}, ${record.iv},
      ${record.authTag}, ${record.resumeTokenHash}
    ) RETURNING draft_id
  `;
  return rows.length > 0;
}

function mapDraft(r) {
  return {
    draftId: r.draft_id, expiresAt: r.expires_at, consentVersion: r.consent_version,
    cryptoVersion: r.crypto_version, ciphertext: r.payload_ciphertext,
    iv: r.payload_iv, authTag: r.payload_auth_tag, resumeTokenHash: r.resume_token_hash
  };
}

export async function rotateDraftToken(oldHash, record) {
  if (getStorageMode() === "memory") {
    for (const [id, current] of localDrafts.entries()) {
      if (current.resumeTokenHash === oldHash && new Date(current.expiresAt).getTime() > Date.now()) {
        localDrafts.set(id, { ...current, ...structuredClone(record), draftId: id });
        return true;
      }
    }
    return false;
  }
  const rows = await getSql()`
    UPDATE beta_drafts SET
      payload_ciphertext = ${record.ciphertext},
      payload_iv = ${record.iv},
      payload_auth_tag = ${record.authTag},
      crypto_version = ${record.cryptoVersion},
      resume_token_hash = ${record.resumeTokenHash},
      updated_at = NOW(),
      expires_at = ${record.expiresAt}
    WHERE resume_token_hash = ${oldHash} AND expires_at > NOW()
    RETURNING draft_id
  `;
  return rows.length > 0;
}

export async function recoverDraftAndRotate(oldHash, newHash) {
  if (getStorageMode() === "memory") {
    for (const [id, current] of localDrafts.entries()) {
      if (current.resumeTokenHash === oldHash && new Date(current.expiresAt).getTime() > Date.now()) {
        const next = { ...current, resumeTokenHash: newHash, updatedAt: new Date().toISOString() };
        localDrafts.set(id, next);
        return structuredClone(current);
      }
    }
    return null;
  }
  const rows = await getSql()`
    UPDATE beta_drafts SET resume_token_hash = ${newHash}, updated_at = NOW()
    WHERE resume_token_hash = ${oldHash} AND expires_at > NOW()
    RETURNING draft_id, expires_at, consent_version, crypto_version,
      payload_ciphertext, payload_iv, payload_auth_tag, resume_token_hash
  `;
  return rows.length ? mapDraft({ ...rows[0], resume_token_hash: oldHash }) : null;
}

export async function deleteDraftByToken(tokenHash) {
  if (getStorageMode() === "memory") {
    for (const [id, record] of localDrafts.entries()) {
      if (record.resumeTokenHash === tokenHash) return localDrafts.delete(id);
    }
    return false;
  }
  const rows = await getSql()`
    DELETE FROM beta_drafts WHERE resume_token_hash = ${tokenHash}
    RETURNING draft_id
  `;
  return rows.length > 0;
}

export async function deleteExpiredSubmissions() {
  if (getStorageMode() === "memory") {
    const now = Date.now();
    let deleted = 0;
    for (const [id, record] of localSubmissions.entries()) {
      if (new Date(record.expiresAt).getTime() <= now) { localSubmissions.delete(id); deleted += 1; }
    }
    return { mode: "memory", deleted };
  }
  const rows = await getSql()`
    WITH target AS (
      SELECT participant_id FROM beta_submissions WHERE expires_at <= NOW()
    ), versions AS (
      DELETE FROM beta_submission_versions WHERE participant_id IN (SELECT participant_id FROM target)
    ), removed AS (
      DELETE FROM beta_submissions WHERE participant_id IN (SELECT participant_id FROM target)
      RETURNING participant_id
    )
    SELECT participant_id FROM removed
  `;
  return { mode: "neon", deleted: rows.length };
}

export async function deleteExpiredDrafts() {
  if (getStorageMode() === "memory") {
    let deleted = 0;
    for (const [id, record] of localDrafts.entries()) {
      if (new Date(record.expiresAt).getTime() <= Date.now()) { localDrafts.delete(id); deleted += 1; }
    }
    return deleted;
  }
  const rows = await getSql()`DELETE FROM beta_drafts WHERE expires_at <= NOW() RETURNING draft_id`;
  return rows.length;
}

export async function consumeRateLimit({ keyHash, route, limit, windowSeconds }) {
  if (getStorageMode() === "memory") {
    const now = Date.now();
    const key = route + ":" + keyHash;
    const current = localRateLimits.get(key);
    if (!current || current.resetAt <= now) {
      localRateLimits.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
      return { allowed: true, remaining: limit - 1, resetAt: now + windowSeconds * 1000 };
    }
    current.count += 1;
    return { allowed: current.count <= limit, remaining: Math.max(0, limit - current.count), resetAt: current.resetAt };
  }
  const rows = await getSql()`
    INSERT INTO api_rate_limits (key_hash, route_key, window_started_at, request_count, expires_at)
    VALUES (${keyHash}, ${route}, NOW(), 1, NOW() + (${windowSeconds} * INTERVAL '1 second'))
    ON CONFLICT (key_hash, route_key) DO UPDATE SET
      request_count = CASE WHEN api_rate_limits.expires_at <= NOW() THEN 1 ELSE api_rate_limits.request_count + 1 END,
      window_started_at = CASE WHEN api_rate_limits.expires_at <= NOW() THEN NOW() ELSE api_rate_limits.window_started_at END,
      expires_at = CASE WHEN api_rate_limits.expires_at <= NOW() THEN NOW() + (${windowSeconds} * INTERVAL '1 second') ELSE api_rate_limits.expires_at END
    RETURNING request_count, expires_at
  `;
  const count = Number(rows[0].request_count);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count), resetAt: new Date(rows[0].expires_at).getTime() };
}

export async function saveSupportTicket(record) {
  if (getStorageMode() === "memory") {
    localSupportTickets.set(record.ticketId, { ...structuredClone(record), status: "open", createdAt: new Date().toISOString() });
    return true;
  }
  const rows = await getSql()`
    INSERT INTO support_tickets (
      ticket_id, created_at, expires_at, category, status, crypto_version,
      payload_ciphertext, payload_iv, payload_auth_tag
    ) VALUES (
      ${record.ticketId}, NOW(), ${record.expiresAt}, ${record.category}, 'open',
      ${record.cryptoVersion}, ${record.ciphertext}, ${record.iv}, ${record.authTag}
    ) RETURNING ticket_id
  `;
  return rows.length > 0;
}

export async function listSupportTickets() {
  if (getStorageMode() === "memory") {
    return [...localSupportTickets.values()].map(({ ticketId, category, createdAt, status }) => ({ ticketId, category, createdAt, status }));
  }
  return getSql()`SELECT ticket_id AS "ticketId", category, created_at AS "createdAt", status FROM support_tickets WHERE expires_at > NOW() ORDER BY created_at DESC LIMIT 100`;
}

export async function updateSupportTicket(ticketId, status) {
  if (getStorageMode() === "memory") {
    const ticket = localSupportTickets.get(ticketId);
    if (!ticket) return false;
    ticket.status = status;
    return true;
  }
  const rows = await getSql()`UPDATE support_tickets SET status = ${status} WHERE ticket_id = ${ticketId} RETURNING ticket_id`;
  return rows.length > 0;
}

export async function recordAuditEvent({ eventType, actorType, actorRole = null, targetType = null, outcome = "success" }) {
  const event = { eventType, actorType, actorRole, targetType, outcome, createdAt: new Date().toISOString() };
  if (getStorageMode() === "memory") { localAuditEvents.push(event); return; }
  await getSql()`
    INSERT INTO operational_audit_events (event_type, actor_type, actor_role, target_type, outcome)
    VALUES (${eventType}, ${actorType}, ${actorRole}, ${targetType}, ${outcome})
  `;
}

export async function getOperationalSummary() {
  if (getStorageMode() === "memory") return {
    submissions: localSubmissions.size, drafts: localDrafts.size,
    openSupportTickets: [...localSupportTickets.values()].filter((x) => x.status === "open").length
  };
  const rows = await getSql()`
    SELECT
      (SELECT COUNT(*) FROM beta_submissions WHERE expires_at > NOW())::int AS submissions,
      (SELECT COUNT(*) FROM beta_drafts WHERE expires_at > NOW())::int AS drafts,
      (SELECT COUNT(*) FROM support_tickets WHERE status = 'open' AND expires_at > NOW())::int AS "openSupportTickets"
  `;
  return rows[0];
}

export async function deleteExpiredSupportTickets() {
  if (getStorageMode() === "memory") {
    let deleted = 0;
    for (const [id, record] of localSupportTickets.entries()) {
      if (new Date(record.expiresAt).getTime() <= Date.now()) { localSupportTickets.delete(id); deleted += 1; }
    }
    return deleted;
  }
  const rows = await getSql()`DELETE FROM support_tickets WHERE expires_at <= NOW() RETURNING ticket_id`;
  return rows.length;
}

export async function getSupportTicket(ticketId) {
  if (getStorageMode() === "memory") {
    const record = localSupportTickets.get(ticketId);
    return record ? structuredClone(record) : null;
  }
  const rows = await getSql()`
    SELECT ticket_id, category, created_at, expires_at, status, crypto_version,
      payload_ciphertext, payload_iv, payload_auth_tag
    FROM support_tickets WHERE ticket_id = ${ticketId} AND expires_at > NOW()
    LIMIT 1
  `;
  if (!rows.length) return null;
  const r = rows[0];
  return {
    ticketId: r.ticket_id, category: r.category, createdAt: r.created_at,
    expiresAt: r.expires_at, status: r.status, cryptoVersion: r.crypto_version,
    ciphertext: r.payload_ciphertext, iv: r.payload_iv, authTag: r.payload_auth_tag
  };
}

export async function deleteExpiredRateLimits() {
  if (getStorageMode() === "memory") {
    let deleted = 0;
    for (const [key, record] of localRateLimits.entries()) {
      if (record.resetAt <= Date.now()) { localRateLimits.delete(key); deleted += 1; }
    }
    return deleted;
  }
  const rows = await getSql()`DELETE FROM api_rate_limits WHERE expires_at <= NOW() RETURNING key_hash`;
  return rows.length;
}

export async function deleteOldAuditEvents() {
  if (getStorageMode() === "memory") {
    const cutoff = Date.now() - 365 * 86400000;
    let deleted = 0;
    for (let i = localAuditEvents.length - 1; i >= 0; i -= 1) {
      if (new Date(localAuditEvents[i].createdAt).getTime() < cutoff) {
        localAuditEvents.splice(i, 1); deleted += 1;
      }
    }
    return deleted;
  }
  const rows = await getSql()`DELETE FROM operational_audit_events WHERE created_at < NOW() - INTERVAL '365 days' RETURNING event_id`;
  return rows.length;
}

export async function updateDraftByToken(tokenHash, record) {
  if (getStorageMode() === "memory") {
    for (const [id, current] of localDrafts.entries()) {
      if (current.resumeTokenHash === tokenHash && new Date(current.expiresAt).getTime() > Date.now()) {
        localDrafts.set(id, { ...current, ...structuredClone(record), resumeTokenHash: tokenHash, draftId: id });
        return true;
      }
    }
    return false;
  }
  const rows = await getSql()`
    UPDATE beta_drafts SET
      payload_ciphertext = ${record.ciphertext},
      payload_iv = ${record.iv},
      payload_auth_tag = ${record.authTag},
      crypto_version = ${record.cryptoVersion},
      updated_at = NOW(),
      expires_at = ${record.expiresAt}
    WHERE resume_token_hash = ${tokenHash} AND expires_at > NOW()
    RETURNING draft_id
  `;
  return rows.length > 0;
}

export async function getSchemaReadiness() {
  const mode = getStorageMode();
  if (mode === "memory") return { participantOperationsReady: true };
  if (mode !== "neon") return { participantOperationsReady: false };
  const rows = await getSql()`
    SELECT
      to_regclass('public.beta_submissions') IS NOT NULL AS submissions,
      to_regclass('public.beta_drafts') IS NOT NULL AS drafts,
      to_regclass('public.beta_submission_versions') IS NOT NULL AS versions,
      to_regclass('public.api_rate_limits') IS NOT NULL AS rate_limits,
      to_regclass('public.support_tickets') IS NOT NULL AS support,
      to_regclass('public.operational_audit_events') IS NOT NULL AS audit,
      EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'beta_submissions' AND column_name = 'access_token_hash'
      ) AS access_tokens,
      EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'beta_submissions' AND column_name = 'updated_at'
      ) AS updated_timestamp,
      EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'operational_audit_events' AND column_name = 'actor_role'
      ) AS audit_role
  `;
  const row = rows[0] || {};
  return {
    participantOperationsReady: Boolean(row.submissions && row.drafts && row.versions &&
      row.rate_limits && row.support && row.audit && row.access_tokens && row.updated_timestamp && row.audit_role)
  };
}
