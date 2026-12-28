# Vercel + Neon Production Verification

**Canonical code:** GitHub main  
**Runtime:** Vercel serverless functions and static assets  
**Database:** Neon PostgreSQL 17, project bazi-intelligence-beta, branch main, database neondb  
**Safety:** This procedure is read-only. It does not deploy, change environment variables, migrate, submit participant data, delete records, or invoke cleanup.

## 1. Runtime map

| Concern | Production component |
|---|---|
| Participant UI | Vercel static output from public/ |
| Assessment API | api/assessment.js → lib/http-handlers.js |
| Participant deletion | api/delete.js → lib/http-handlers.js |
| Health/readiness | api/health.js |
| Expiry cleanup | api/cleanup.js, invoked by Vercel Cron |
| Persistence | Neon neondb.public.beta_submissions |
| Runtime secrets | Vercel Production Environment Variables |

There is no separate always-on application server in production. server.js is a local development/test harness only, not a production runtime prerequisite.

## 2. Vercel project and deployment identity

In Vercel dashboard, open the BaZi project and record project name/ID, Git repository koenbroto25/bazi, production branch main, latest Production deployment commit SHA, deployment state, and production URL.

Compare the deployed commit SHA with canonical GitHub main. A deployment from an older SHA does not prove the latest repository changes are live.

The connected Vercel integration currently exposes no BaZi project in its project listing. Do not infer a project URL or substitute another project. The owner must connect/select the correct Vercel team/project before automated deployment inspection can be completed.

## 3. Production environment-variable inventory

In Vercel Project → Settings → Environment Variables, verify that Production contains these names. Never copy or reveal their values in logs, screenshots, chat, or Git.

| Variable | Purpose |
|---|---|
| DATABASE_URL | Neon project, branch main, database neondb; use the pooled endpoint for serverless runtime |
| DATA_ENCRYPTION_KEY_HEX | 32-byte application encryption key, 64 hex characters |
| DELETE_TOKEN_HMAC_SECRET | Independent high-entropy deletion-token hashing secret |
| PARTICIPANT_TOKEN_HMAC_SECRET | Independent secret of at least 32 bytes for participant access, draft recovery and rate-limit identity HMACs |
| CRON_SECRET | Bearer secret protecting expiry cleanup |
| NODE_ENV | production |
| ALLOW_IN_MEMORY_DEV | Must not enable in-memory fallback in production |

Confirm Production scope and ensure Preview/Development values do not point to unrelated databases. The participant token HMAC secret is mandatory in Production; without it, participant credential creation fails. Do not rotate or edit variables during verification.

## 4. Read-only live checks

From the approved Production URL:
1. GET / — expect HTTP 200 and the participant application.
2. GET /privacy.html — expect HTTP 200.
3. GET /items.json — expect HTTP 200 and 50 questionnaire items.
4. GET /api/health — expect HTTP 200, status=ok, readiness=ready, persistence=neon, schema.participantOperationsReady=true and securityConfiguration=ready. The readiness response remains not_ready until all four required runtime secrets are present and correctly shaped.
5. Check static/API response headers: CSP, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, and Cache-Control: no-store on API responses.
6. Review Vercel runtime logs for errors without exporting participant payloads, tokens, IP addresses, or sensitive metadata.

Do not call POST /api/assessment, POST /api/delete, or GET/POST /api/cleanup in this read-only pass. These operations can create/delete participant records or invoke retention cleanup.

## 5. Neon read-only verification already completed

The connected Neon inspection confirmed:
- Project bazi-intelligence-beta (dark-dew-08749689).
- Branch main (br-raspy-hall-bsji353u), default branch, state ready.
- Database neondb; PostgreSQL major version 17.
- Table `public.beta_submissions` has 13 columns, including encrypted payload fields, deletion-token hash, access-token hash and `updated_at`.
- Migration `0002_participant_operations.sql` is applied on Production `main`.
- Additional tables: `beta_submission_versions`, `beta_drafts`, `api_rate_limits`, and `operational_audit_events`.
- Expected indexes for participant version history, draft expiry, rate-limit expiry, audit chronology and unique participant access-token hashes are present.
- CHECK constraint limits `chart_status` to `not_requested`, `calculated`, or `failed`.
- Post-migration catalog verification returned all five expected tables and both new submission columns as present.

No participant rows were read, inserted, updated or deleted. The only Production change was the explicitly requested schema-only migration 0002, applied transactionally. No cleanup, role/grant change, or branch/project setting change was performed.

## 6. Browser and accessibility verification

Against the approved Vercel Production URL, without submitting participant data:
- Desktop Chromium: landing, privacy, consent text, question navigation, review/edit and result layout.
- Mobile viewport: responsive layout, no horizontal overflow, readable controls and touch targets.
- Keyboard only: skip link, tab order, radio-group operation, review/edit navigation, visible focus and error announcements.
- 200% zoom: content and controls remain usable without clipping.
- Screen reader: headings, landmarks, fieldset/legend, radio labels, progress value, live feedback, button names and focus changes.
- Console/network: no uncaught errors, mixed content, unexpected third-party trackers or blocked first-party assets.
- Security: inspect CSP violations and final response headers at the actual host.

A full submit/delete lifecycle requires a separately approved synthetic-data write window and is excluded from the read-only pass.

## 7. Operational checks

- Confirm the Vercel Cron entry in vercel.json and its intended schedule.
- Confirm CRON_SECRET exists in Production without revealing its value.
- Test cleanup authorization only in an isolated non-production environment; do not invoke production cleanup for a negative test.
- Review Neon backup/PITR retention and restore capabilities without changing them.
- Record alert ownership, incident escalation, key rotation process, RPO/RTO and restore-drill evidence. A restore drill must target an isolated non-production environment and requires explicit approval before creating/modifying database resources.

## 8. Evidence record

Record timestamp, Vercel project ID, production URL, deployment ID, deployed commit SHA, GitHub main SHA, HTTP status codes, redacted health response, header results, browser/OS/version, viewport, assistive technology, defects and Neon schema result.

Never attach secrets, participant records, deletion tokens, raw answers, birth details or sensitive runtime logs.
