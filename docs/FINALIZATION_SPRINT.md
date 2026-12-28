# Finalization Sprint — BaZi Intelligence

**Date:** 28 December 2026  
**Repository:** `koenbroto25/bazi`  
**Canonical branch:** `main` only  
**Execution mode:** parallel workstreams, one integrated acceptance sequence  
**Environment rule:** GitHub-hosted runners only; never build, serve, or test on the owner's laptop.

## 1. Objective

Finish every application-development task that can be completed safely in the repository and remote CI, then produce an evidence-based release-readiness decision. Do not declare the application final merely because CI is green. Final product acceptance requires hosted runtime evidence, adult-volunteer usability feedback, fixes, regression, and the owner's explicit acceptance.

Research execution is out of scope. Research hypotheses, statistical thresholds, sample-size/power decisions, preregistration, ethics review, and formal research-data collection must not block application engineering. The beta remains product usability/technical testing, not formal research.

## 2. Parallel workstreams

| Lane | Scope | Current evidence | Remaining exit criteria |
|---|---|---|---|
| A. CI and code integrity | pinned dependencies, syntax, unit/integration, static contracts, remote browser | CI #193 passed 70 tests, 0 failed, 0 skipped on HEAD `1c52f2d41e213d2b9ba8ea29304c8e7efa10c780`; CI #188 docs run passed | Continue targeted regression on any subsequent code change; no skipped or quarantined release tests |
| B. Big Five participant UX | adult consent, separate optional consents, 50-item flow, review/edit, scoring, results | Big Five-only Chromium journey passed in #193; keyboard and responsive checks also passed | manual screen-reader/200% zoom review; broader browser/device review |
| C. BaZi and Zi Wei journey | birth-data validation, separate consent, both engines, chart result/provenance, independent engine status | both engines' complete consented browser journey and provenance display passed in #193; all 24 hours and boundary distances 0/5/6 min covered | independent calendar/solar-term golden fixtures and reviewer sign-off; engine failure UI path review |
| D. Participant data lifecycle | encrypted submission, access/export/correction, deletion, draft recovery/rotation/expiry | synthetic HTTP lifecycle and draft recovery/deletion pass in prior CI; strict delete confirmation implemented | browser failure-path coverage; verify no secret/raw answer leakage; confirm expiry behavior in isolated test |
| E. Security and privacy | consent integrity, token handling, encryption boundaries, rate limits, headers, no raw PII in logs/storage | static privacy/accessibility checks and API lifecycle tests exist | review all routes and error paths; verify hosting headers/log redaction on approved live URL |
| F. Chart conformance | pinned engine versions, timezone, Zi Wei 13 time-index mapping, Li Chun/solar-term boundaries, leap/calendar behavior | deterministic normal fixtures and engine independence tests exist | complete independent golden fixtures and reviewer sign-off; distinguish product calculation behavior from scientific validity |
| G. Database and operations | schema, migration 0002, secrets, backup/PITR, retention, restore, cron, incident response | Migration 0002 applied transactionally to Neon Production `main`; post-apply verification confirms all five tables and both new columns | configure all Production secrets; verify actual backup/PITR facts; complete an approved isolated restore drill |
| H. Release/runtime | Vercel project identity, deployed SHA, runtime health, HTTPS, responsive/browser/assistive tech | no connected BaZi Vercel project or Production deployment visible through current integration; no verified live URL | owner supplies/identifies the correct existing Production URL and approves read-only runtime verification |
| I. Product usability and acceptance | controlled usability with adult volunteers, feedback triage, fixes, regression, acceptance | not yet performed | approved hosted URL, volunteer test protocol, feedback round(s), resolved high-severity findings, owner acceptance |

## 3. One-session execution order

The lanes can be prepared and advanced in parallel, but their evidence must converge in this order:

1. **Freeze scope and repository integrity:** verify only `main`, inspect latest commit, ensure no accidental local environment files or secrets, and keep deployment workflows disabled/uninvoked.
2. **Complete remote automated checks:** unit, engine fixtures, API lifecycle, static privacy/accessibility, browser journeys, and JavaScript syntax. Fix each failure and rerun on the resulting `main` HEAD.
3. **Close application journeys:** Big Five-only, chart-consented BaZi+Zi Wei, draft save/recover/delete, participant access/correction/export/deletion, validation failures, network failures, and independent engine failure states.
4. **Close code-level security review:** inspect request validation, consent enforcement, token lifecycle, encryption, rate limiting, CORS/headers, cache policy, logging, error messages, and data minimization. Use synthetic data only.
5. **Close chart calculation product behavior:** test supported inputs, timezone normalization, missing/uncertain birth time, engine failure isolation, provenance display, and reproducibility. Record unverified convention questions rather than inventing authoritative answers.
6. **Close operational design:** reconcile runbooks, required secret names, migration inventory, retention/cleanup, monitoring, backup/PITR, incident response, and restore drill prerequisites. Do not execute Production mutations.
7. **Read-only hosted verification:** only after the owner identifies the existing Production URL and explicitly requests/approves the read-only check. Verify GET endpoints, headers, health/readiness, deployed SHA and browser behavior. No participant submission, deletion, cleanup, migration, deployment, environment-variable edit, or secret rotation.
8. **Adult-volunteer usability round:** only after product safety/readiness and a hosted URL are approved. Collect product feedback only; do not repurpose it as research data.
9. **Fix and regression:** triage findings, repair code on `main`, rerun all relevant remote tests, and publish evidence.
10. **Owner acceptance:** provide a final matrix with PASS / BLOCKED / NOT RUN, links to CI, known limitations, and explicit decision request. The application is not declared final until owner acceptance is recorded.

## 4. Hard constraints

- One GitHub branch: `main`. Do not create feature, staging, preview, or temporary branches.
- One Neon Production branch: `main`. Do not create another branch or disposable database without explicit approval.
- No tests, build, server, localhost, or npm commands on the owner's laptop. The laptop is only a browser client for an approved hosted HTTPS URL.
- No Vercel Preview. Do not create or link a Vercel project, deployment, or environment as a workaround.
- No Production deploy, migration, schema/data mutation, participant submission, participant deletion, cleanup, restore, or secret/environment change without separate explicit approval for that exact action.
- Automated tests use synthetic/in-memory data and remote GitHub-hosted runners.
- Never read participant rows or expose secrets, raw answers, birth details, access tokens, or deletion tokens in logs/reports.
- Do not invite participants before application readiness; product volunteers must be adults (18+).
- Do not claim predictive validity, diagnosis, fortune prediction, or scientific confirmation for BaZi/Zi Wei.

## 5. Current evidence snapshot

- CI #186: 67 passed, 0 failed, 0 skipped; remote Chromium covered keyboard entry, four viewport widths, full Big Five-only flow, and draft recovery/deletion.  
  https://github.com/koenbroto25/bazi/actions/runs/52137543120
- CI #188: success on documentation commit `8fe1cbb3d2d360f430b37242d76f5313ed429f29`.  
  https://github.com/koenbroto25/bazi/actions/runs/52137760335
- CI #189: adds a full synthetic browser journey with separate chart consent and BaZi + Zi Wei results; result must be checked before claiming pass.  
  https://github.com/koenbroto25/bazi/actions/runs/52313478146
- CI #193: **70 passed, 0 failed, 0 skipped** on exact HEAD `1c52f2d41e213d2b9ba8ea29304c8e7efa10c780`. Includes 4 Chromium journeys: keyboard/responsive, Big Five-only submission, encrypted draft recovery/deletion, and separately consented BaZi + Zi Wei calculation with visible results/provenance. Also adds all-hour Zi Wei timeIndex and 0/5/6-minute boundary tests. https://github.com/koenbroto25/bazi/actions/runs/52313873418
- CI #196: **SUCCESS** on exact `main` HEAD `0562fec65acc2fa1f1ca30f5d067fe4729294b62`; pinned dependency install, Chromium install, browser script syntax, unit/engine tests, verifier-script syntax and repository safety checks all completed. https://github.com/koenbroto25/bazi/actions/runs/52314426045
- Existing engine fixtures verify deterministic normal-case output, pinned engine/convention metadata, 12 Zi Wei palaces, and independent engine-failure recording.
- Neon schema was inspected without reading participant rows. Migration `0002_participant_operations.sql` was then applied transactionally to Production branch `main`; post-apply verification confirms `beta_submission_versions`, `beta_drafts`, `api_rate_limits`, `operational_audit_events`, `access_token_hash` and `updated_at`.
- No BaZi Vercel Production URL/deployment is currently verified through the connected integration.

## 6. Final acceptance matrix

| Acceptance area | PASS means |
|---|---|
| Repository | canonical `main` is the only branch and contains the tested commit |
| CI | all required remote jobs green on final HEAD; no hidden/skipped critical tests |
| Participant UX | Big Five-only and separately consented chart flows work in browser |
| Calculation | both chart engines return structured results or clearly isolated failure status; provenance is visible |
| Data lifecycle | create/recover/rotate/export/correct/delete behaviors pass with synthetic records |
| Privacy/security | no raw answers or secrets in browser storage/logs; consent and token controls enforced |
| Accessibility | automated checks plus keyboard, screen-reader, zoom and responsive review evidence |
| Operations | migration, backup, retention, monitoring, incident and restore procedures are verified or explicitly blocked |
| Hosted runtime | approved URL, deployed SHA, health, headers and browser checks verified |
| Usability | adult-volunteer feedback completed and high-severity findings resolved |
| Owner acceptance | explicit final approval recorded |

A green CI result alone cannot satisfy hosted-runtime, operational, volunteer-usability, or owner-acceptance rows.

## 7. Open blockers requiring owner action

1. Complete the secure Production environment-variable inventory, including `PARTICIPANT_TOKEN_HMAC_SECRET`; no secret values may be shared in chat.
2. Verify Neon backup/PITR plan, retention, RPO/RTO and complete an explicitly approved isolated restore drill.
3. Resolve remaining manual accessibility, independent chart golden-fixture review, hosted runtime and adult-volunteer usability gates after the Vercel project is connected.

Until these actions occur, those rows remain **BLOCKED / NOT RUN**, not silently marked complete.
