import test from "node:test";
import assert from "node:assert/strict";
import { getTrustedClientIdentity } from "../lib/request-identity.js";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("participant operations migration includes encrypted draft, access, correction, support and audit storage", async () => {
  const sql = await read("../db/migrations/0002_participant_operations.sql");
  for (const table of [
    "beta_drafts", "beta_submission_versions", "api_rate_limits",
    "support_tickets", "operational_audit_events"
  ]) assert.match(sql, new RegExp("CREATE TABLE IF NOT EXISTS " + table));
  assert.match(sql, /access_token_hash/);
  assert.match(sql, /updated_at TIMESTAMPTZ/);
  assert.match(sql, /resume_token_hash TEXT NOT NULL UNIQUE/);
  assert.match(sql, /actor_role TEXT/);
  assert.match(sql, /payload_ciphertext TEXT NOT NULL/);
});

test("production API routes are wired for participant operations and admin", async () => {
  const [server, draft, participant, support, admin] = await Promise.all([
    read("../server.js"), read("../api/draft.js"), read("../api/participant.js"),
    read("../api/support.js"), read("../api/admin.js")
  ]);
  for (const route of ["/api/draft", "/api/participant", "/api/support", "/api/admin"]) {
    assert.ok(server.includes(route));
  }
  assert.match(draft, /handleDraft/);
  assert.match(participant, /handleParticipantRights/);
  assert.match(support, /handleSupport/);
  assert.match(admin, /handleAdmin/);
});

test("admin browser workspace never persists bearer credentials to browser storage", async () => {
  const js = await read("../public/assets/admin.js");
  assert.doesNotMatch(js, /localStorage|sessionStorage/);
  assert.match(js, /let adminToken = ""/);
  assert.match(js, /Authorization: "Bearer " \+ adminToken/);
});

test("operations runbook records external backup and restore evidence as open gates", async () => {
  const doc = await read("../docs/OPERATIONS_SECURITY_RUNBOOK.md");
  assert.match(doc, /Restore drill — not executed/);
  assert.match(doc, /RPO and RTO/);
  assert.match(doc, /Migration is committed but \*\*not applied\*\*/);
  assert.match(doc, /does not send email notifications/);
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
