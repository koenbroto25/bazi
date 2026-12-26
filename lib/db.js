import { neon } from "@neondatabase/serverless";

const localSubmissions = new Map();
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
      payload_auth_tag, deletion_token_hash
    ) VALUES (
      ${record.participantId}, ${record.expiresAt}, ${record.consentVersion},
      ${record.instrumentVersion}, ${record.chartStatus}, ${record.cryptoVersion},
      ${record.ciphertext}, ${record.iv}, ${record.authTag}, ${record.deletionTokenHash}
    )
  `;
  return { mode };
}

export async function deleteSubmissionByToken(tokenHash) {
  const mode = getStorageMode();
  if (mode === "memory") {
    for (const [participantId, record] of localSubmissions.entries()) {
      if (record.deletionTokenHash === tokenHash) {
        localSubmissions.delete(participantId);
        return true;
      }
    }
    return false;
  }
  if (mode !== "neon") throw new Error("Persistent storage is not configured.");
  const sql = getSql();
  const rows = await sql`
    DELETE FROM beta_submissions
    WHERE deletion_token_hash = ${tokenHash}
    RETURNING participant_id
  `;
  return rows.length > 0;
}

export async function deleteExpiredSubmissions() {
  const mode = getStorageMode();
  if (mode === "memory") {
    const now = Date.now();
    let deleted = 0;
    for (const [participantId, record] of localSubmissions.entries()) {
      if (new Date(record.expiresAt).getTime() <= now) {
        localSubmissions.delete(participantId);
        deleted += 1;
      }
    }
    return { mode, deleted };
  }
  if (mode !== "neon") throw new Error("Persistent storage is not configured.");
  const sql = getSql();
  const rows = await sql`DELETE FROM beta_submissions WHERE expires_at <= NOW() RETURNING participant_id`;
  return { mode, deleted: rows.length };
}
