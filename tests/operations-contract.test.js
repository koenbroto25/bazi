import test from "node:test";
import assert from "node:assert/strict";
import { getTrustedClientIdentity } from "../lib/request-identity.js";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("participant migration contains only participant data operations and metadata audit", async () => {
  const sql = await read("../db/migrations/0002_participant_operations.sql");
  for (const table of ["beta_drafts", "beta_submission_versions", "api_rate_limits", "operational_audit_events"]) {
    assert.match(sql, new RegExp("CREATE TABLE IF NOT EXISTS " + table));
  }
  assert.match(sql, /access_token_hash/);
  assert.match(sql, /updated_at TIMESTAMPTZ/);
  assert.match(sql, /resume_token_hash TEXT NOT NULL UNIQUE/);
  assert.match(sql, /actor_type TEXT NOT NULL CHECK \(actor_type IN \('participant', 'system'\)\)/);
  assert.doesNotMatch(sql, /actor_role|owner|privacy|ops|support_tickets/);
  assert.match(sql, /payload_ciphertext TEXT NOT NULL/);
});

test("runtime exposes participant APIs only; admin and support routes are absent", async () => {
  const [server, draft, participant] = await Promise.all([
    read("../server.js"), read("../api/draft.js"), read("../api/participant.js")
  ]);
  for (const route of ["/api/draft", "/api/participant"]) assert.ok(server.includes(route));
  for (const route of ["/api/admin", "/api/support", "/admin.html", "/support.html"]) {
    assert.equal(server.includes(route), false);
  }
  assert.match(draft, /handleDraft/);
  assert.match(participant, /handleParticipantRights/);
});

test("no admin role credentials or role authorization remain in participant runtime", async () => {
  const [security, handlers, env] = await Promise.all([
    read("../lib/participant-security.js"), read("../lib/participant-handlers.js"), read("../.env.example")
  ]);
  assert.doesNotMatch(security + handlers + env, /ADMIN_(OWNER|PRIVACY|OPS)_TOKEN|verifyAdminToken|hashAdminToken|owner|privacy\s*,\s*ops/i);
});

test("operations runbook records applied migration and external backup/restore release gates", async () => {
  const doc = await read("../docs/OPERATIONS_SECURITY_RUNBOOK.md");
  assert.match(doc, /Restore drill — not executed/);
  assert.match(doc, /actual RPO and RTO/);
  const tick = String.fromCharCode(96);
  assert.ok(doc.includes("Migration " + tick + "0002_participant_operations.sql" + tick + " was applied successfully to Neon Production branch " + tick + "main" + tick));
  assert.ok(doc.includes("runtime secrets, backup/PITR evidence and restore drill remain external release gates"));
  assert.match(doc, /no administrator accounts or administrator roles/i);
  assert.match(doc, /PARTICIPANT_TOKEN_HMAC_SECRET/);
});

test("hosted responses configure HSTS and restrictive browser security headers", async () => {
  const config = await read("../vercel.json");
  assert.match(config, /"key": "Strict-Transport-Security"[\s\S]*?"value": "max-age=31536000"/);
  assert.match(config, /"key": "X-Content-Type-Options"[\s\S]*?"value": "nosniff"/);
  assert.match(config, /"key": "X-Frame-Options"[\s\S]*?"value": "DENY"/);
  assert.match(config, /"key": "Content-Security-Policy"/);
});

test("rate limiting trusts only Vercel Proxy x-real-ip in production runtime", () => {
  const previous = process.env.VERCEL;
  process.env.VERCEL = "1";
  try {
    const identity = getTrustedClientIdentity({
      ip: "192.0.2.90",
      headers: { "x-real-ip": "203.0.113.17", "x-forwarded-for": "198.51.100.99" }
    });
    assert.equal(identity, "203.0.113.17");
    assert.equal(getTrustedClientIdentity({
      headers: { "x-forwarded-for": "198.51.100.99" }
    }), null);
  } finally {
    if (previous === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previous;
  }
});
