import { neon } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  process.stderr.write("DATABASE_URL is missing. Copy it from the dedicated Neon project into the private local .env file.\n");
  process.exitCode = 1;
} else {
  try {
    const sql = neon(connectionString);
    const rows = await sql`
      SELECT
        current_database() AS database_name,
        current_setting('server_version_num')::integer AS server_version_num,
        to_regclass('public.beta_submissions') IS NOT NULL AS beta_schema_ready
    `;
    const row = rows[0];
    if (!row || !row.beta_schema_ready) {
      process.stderr.write("Connected to PostgreSQL, but public.beta_submissions is missing. Apply db/migrations/0001_initial.sql first.\n");
      process.exitCode = 2;
    } else {
      const majorVersion = Math.floor(row.server_version_num / 10000);
      process.stdout.write([
        "Neon connection: OK",
        `Database: ${row.database_name}`,
        `PostgreSQL major: ${majorVersion}`,
        "Beta schema: present",
        "No participant data was read or written."
      ].join("\n") + "\n");
    }
  } catch (error) {
    process.stderr.write(`Neon connection failed: ${error instanceof Error ? error.message : "Unknown database error"}\n`);
    process.exitCode = 3;
  }
}
