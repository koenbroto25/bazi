import { neon } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  process.stderr.write("DATABASE_URL is missing. Configure the approved Neon connection string in the secure environment used for this verification. Never paste it into chat or commit it.\n");
  process.exitCode = 1;
} else {
  try {
    const sql = neon(connectionString);
    const rows = await sql`
      SELECT
        current_database() AS database_name,
        current_setting('server_version_num')::integer AS server_version_num,
        to_regclass('public.beta_submissions') IS NOT NULL AS submissions,
        to_regclass('public.beta_submission_versions') IS NOT NULL AS versions,
        to_regclass('public.beta_drafts') IS NOT NULL AS drafts,
        to_regclass('public.api_rate_limits') IS NOT NULL AS rate_limits,
        to_regclass('public.operational_audit_events') IS NOT NULL AS audit,
        EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'beta_submissions' AND column_name = 'access_token_hash'
        ) AS access_tokens,
        EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'beta_submissions' AND column_name = 'updated_at'
        ) AS updated_timestamp
    `;
    const row = rows[0];
    const participantOperationsReady = Boolean(row && row.submissions && row.versions && row.drafts && row.rate_limits && row.audit && row.access_tokens && row.updated_timestamp);
    if (!participantOperationsReady) {
      process.stderr.write("Connected to PostgreSQL, but the participant operations schema is incomplete. Verify migrations 0001 and 0002 on the intended Neon branch.\n");
      process.exitCode = 2;
    } else {
      const majorVersion = Math.floor(row.server_version_num / 10000);
      process.stdout.write([
        "Neon connection: OK",
        `Database: ${row.database_name}`,
        `PostgreSQL major: ${majorVersion}`,
        "Base schema: present",
        "Participant operations schema (migration 0002): ready",
        "No participant data was read or written."
      ].join("\n") + "\n");
    }
  } catch (error) {
    process.stderr.write(`Neon connection failed: ${error instanceof Error ? error.message : "Unknown database error"}\n`);
    process.exitCode = 3;
  }
}
