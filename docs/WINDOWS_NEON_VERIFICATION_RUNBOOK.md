# Windows + Neon Verification Runbook

**Project:** BaZi Intelligence  
**Canonical branch:** `main` only  
**Runtime:** Node.js 22  
**Database:** dedicated BaZi Intelligence Neon project, branch `main`  
**Current authorization:** local synthetic testing and read-only Neon verification only. Deployment and all Neon writes/migrations are on hold pending explicit owner approval.

## 1. Safety boundaries

- Do not create another Git branch.
- Do not connect this application to another project's Neon database.
- Do not run migrations, INSERT, UPDATE, DELETE, cleanup, or synthetic persistence tests against Neon until the owner explicitly approves that specific write operation.
- Never paste `.env`, connection strings, encryption keys, deletion secrets, or participant data into chat, GitHub issues, logs, or screenshots.
- Use synthetic birth dates and synthetic answers only. Do not use real volunteer data during engineering verification.
- Do not deploy, publish GitHub Pages, invite volunteers, or enable a scheduled cleanup job during this runbook.

## 2. Verify the Windows workstation

Open PowerShell in the repository directory:

```powershell
git status --short --branch
git branch --show-current
git remote -v
node --version
npm --version
```

Expected:
- Current branch is `main`.
- `origin` points to `https://github.com/koenbroto25/bazi.git` (or the equivalent SSH URL).
- Node reports v22.x.
- No unexpected modified files or committed secrets.

If the working tree contains user changes, stop and preserve them. Do not reset, clean, or overwrite them.

## 3. Install and run repository checks

```powershell
git pull --ff-only origin main
npm ci
npm test
node --check server.js
node --check lib/http-handlers.js
node --check scripts/verify-neon.js
```

Acceptance:
- `npm ci` exits 0 from the committed lockfile.
- `npm test` exits 0; record total/passed/failed/skipped counts.
- All three syntax checks exit 0.
- Do not claim browser, Neon, or production acceptance from these checks.

## 4. Start local application without Neon

Ensure the private `.env` is absent or does not contain a database URL for this isolated lane. Start:

```powershell
$env:ALLOW_IN_MEMORY_DEV = "true"
$env:NODE_ENV = "development"
npm run dev
```

In a second PowerShell window:

```powershell
$health = Invoke-RestMethod http://127.0.0.1:3000/api/health
$health | ConvertTo-Json -Depth 8
(Invoke-WebRequest http://127.0.0.1:3000/).StatusCode
(Invoke-WebRequest http://127.0.0.1:3000/privacy.html).StatusCode
(Invoke-WebRequest http://127.0.0.1:3000/items.json).StatusCode
```

Acceptance:
- Health reports `status=ok`, `readiness=ready`, and `persistence=memory`.
- Landing, privacy, and item assets return HTTP 200.
- The item JSON contains exactly 50 questionnaire items.
- Response headers include CSP, `X-Frame-Options: DENY`, and `X-Content-Type-Options: nosniff`.
- Stop the server with Ctrl+C. In-memory records are intentionally discarded when the process exits.

## 5. Browser walkthrough (synthetic data only)

Use a current desktop browser and a narrow/mobile viewport. Do not invite volunteers.

1. Open `http://127.0.0.1:3000`; inspect layout and console errors.
2. Read the privacy and consent information.
3. Confirm the adult-only eligibility gate and separate personality/chart consent.
4. Complete all 50 items using synthetic answers.
5. Review answers, edit one section, and verify the edited answer is retained before submission.
6. Complete the Big Five-only path. Verify five dimensions, non-diagnostic language, and absence of chart output.
7. Restart the app and confirm no local draft or participant data is unexpectedly retained.
8. Separately test chart-consented synthetic data only if local in-memory mode is active; verify BaZi and Zi Wei results/statuses and engine provenance.
9. Copy the deletion token, use the deletion control, and verify the success state. Do not share the token.
10. Check keyboard-only navigation, visible focus, skip link, labels, error feedback, zoom at 200%, and responsive layout.

Record browser/OS/version, viewport, steps, expected/actual result, and a redacted screenshot where useful. Real screen-reader and physical-device checks remain separate evidence.

## 6. Read-only Neon verification — no writes

Only use this section if the owner has locally confirmed the Neon project and branch shown in the Neon console. The connection string must remain in a private local `.env` file.

Required local variables:
- `DATABASE_URL`: dedicated BaZi Intelligence project's `main` branch and `neondb`.
- `DATA_ENCRYPTION_KEY_HEX`: 64 hexadecimal characters.
- `DELETE_TOKEN_HMAC_SECRET`: at least 32 bytes.

Do not send these values to ChatGPT or commit them. Confirm the database target visually in the Neon console before running the command.

```powershell
npm run db:verify
```

This script performs read-only SELECT/catalog checks. Expected output includes:
- Neon connection: OK
- Database: neondb
- PostgreSQL major: 17 (or the actual approved server major)
- Beta schema: present
- No participant data was read or written.

Possible exit codes:
- `1`: DATABASE_URL missing.
- `2`: connected, but expected table is missing.
- `3`: connection/query failure.

Do not run migration SQL or any write test as part of this runbook. A schema mismatch must be reported for owner review; do not repair it automatically.

## 7. Deferred write verification (requires separate explicit approval)

The following are intentionally not authorized by this runbook:
- applying or changing migrations;
- synthetic INSERT/DELETE persistence tests against Neon;
- testing expiry cleanup against Neon;
- changing database roles, grants, branches, compute, or project settings.

If later authorized, define a separate test window, confirm the exact project/branch/database, use a uniquely identifiable synthetic record, verify deletion and absence afterward, and capture redacted evidence. Never use real volunteer records.

## 8. Evidence record

Record:
- repository commit SHA and branch;
- Windows version, Node and npm versions;
- `npm ci` and `npm test` exit codes and test counts;
- local health response (without secrets);
- static/API status codes and security-header checks;
- browser/version, viewport, and walkthrough outcome;
- Neon read-only verification outcome and timestamp, if run;
- defects, severity, reproduction steps, and follow-up commit.

## 9. Stop conditions

Stop and report rather than improvising if:
- branch is not `main`, origin is unexpected, or local changes are unrecognized;
- Node is not 22.x;
- `.env` points to an uncertain database;
- the Neon console target does not match the dedicated BaZi project and `main`;
- a migration or write is proposed without explicit approval;
- the application returns an unexpected participant-data response or exposes secrets;
- any critical privacy, security, or calculation defect appears.
