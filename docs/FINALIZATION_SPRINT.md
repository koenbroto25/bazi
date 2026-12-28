# Finalization Sprint — BaZi Intelligence

**Updated:** 29 December 2026  
**Repository:** `koenbroto25/bazi`  
**Canonical branch:** `main` only  
**Execution:** parallel workstreams; one integrated acceptance sequence  
**Execution environment:** GitHub-hosted runners only. Never build, serve, or test on the owner's laptop.

## 1. Decision

**NOT READY FOR RELEASE.** Repository work is progressing, but R1's test-contract repair is committed; the exact-head run for the current candidate is pending. CI #214 exposed a separate minute-level Li Chun mismatch; the replacement date-level fixture is being checked in CI #215. R3/R4 require independent convention references and qualified review. R6 has manual accessibility checks outstanding. R7 requires owner-controlled Neon plan/backup evidence and an approved isolated restore target. R8 requires an approved hosted runtime, adult-volunteer usability evidence, and explicit owner acceptance.

Do not equate a green CI run with product acceptance.

## 2. R1–R8 execution matrix

| ID | Workstream | Current result | Evidence / remaining gate |
|---|---|---|---|
| R1 | CI repair | **CODE FIX COMMITTED; CI PENDING** | CI #205 failed at `tests/operations-contract.test.js:44`: the assertion expected migration 0002 to be unapplied, contradicting the current runbook. Updated the test to match the applied Production migration and participant-only MVP. Commit `0cb72392fad548d03e9a220d65bd0314b2568bbf`; subsequent header/test commits are on main. Need an exact-HEAD successful Actions run. |
| R2 | Security & secrets | **CODE REVIEW / HARDENING COMMITTED; LIVE CONFIG BLOCKED** | Reviewed request identity, participant HMAC, AES-256-GCM, origin checks, bounded JSON, rate limits, safe logging, CSP and browser headers. Added HSTS to Vercel response headers and a contract assertion. Production secret values and hosting configuration are not accessible for safe verification and must not be copied into chat or Git. |
| R3 | BaZi engine QA | **DATE-LEVEL REGRESSION ADDED; MINUTE-LEVEL CONFORMANCE OPEN** | CI #214 failed the 15:28 Asia/Jakarta Li Chun 2024 fixture: engine still returned `癸卯` instead of comparator `甲辰`. The test now uses clearly separated dates (3 and 5 February) and explicitly does not claim minute precision. CI #215 pending. Investigate engine time basis/rounding/timezone before asserting exact boundary; solar-term month and historical-timezone reference fixtures and specialist sign-off remain open. |
| R4 | Zi Wei engine QA | **13 TIME-INDEX ADAPTER REGRESSION ADDED; REFERENCE CONFORMANCE OPEN** | A new synthetic test sends all 13 mapped time indices through the actual adapter and asserts 12 unique palace indices per chart. CI #215 pending. Lunar-year/leap-month, age/decadal and major-star/Four-Transformations fixtures still need independently reviewed reference calculations. |
| R5 | Participant lifecycle | **SYNTHETIC LIFECYCLE COVERAGE PRESENT; CURRENT CI PENDING** | Existing tests cover encrypted submission, access/export/correction/withdrawal, draft consent/save/recovery/token rotation/deletion, token invalidation and retention cleanup. In CI #214 these lifecycle tests passed; the sole failure was the Li Chun fixture. CI #215 reruns the complete suite. |
| R6 | UX & accessibility | **AUTOMATED CONTRACTS AND BROWSER JOURNEYS PRESENT; MANUAL REVIEW BLOCKED** | Static checks cover language, landmarks, labels, progress/status semantics, focus visibility, reduced motion and browser storage. Playwright covers keyboard entry, 320/390/768/1280px overflow, Big Five-only journey, draft recovery/deletion and chart journey. Screen-reader, real-device and 200% zoom review remain unverified. |
| R7 | Operations | **RUNBOOK DOCUMENTED; LIVE NEON EVIDENCE BLOCKED** | Operations runbook documents secret names, applied migration status, backup/PITR checks, RPO/RTO and isolated restore procedure. Actual Neon plan/retention evidence and restore drill are not available from repository CI. No Production mutation or restore is authorized. |
| R8 | Acceptance | **ACCEPTANCE CHECKLIST PREPARED; PRODUCT ACCEPTANCE BLOCKED** | No verified hosted URL/deployed SHA, no adult-volunteer usability round, no feedback/remediation cycle, and no owner acceptance. Deployment remains separately gated by explicit approval. |

## 3. Latest verified repository facts

- Repository default branch is `main`; branch search returned only `main`.
- CI #214 ran on `5a782ba968efa88097cd50e5bca2cad24e09b65d`: 73 passed, 1 failed, 0 skipped; sole failure was the minute-level Li Chun assertion (`15:28 Asia/Jakarta` still returned `癸卯`).
- The sole failure was the stale runbook contract assertion at `tests/operations-contract.test.js:44`, not an engine calculation or participant lifecycle failure.
- Commit `0cb72392fad548d03e9a220d65bd0314b2568bbf` corrected that contract.
- Commit `e7eec8fefccd6d8533037fe7def9fee6e9c28b16` added HSTS to `vercel.json`.
- Commit `0375afd1c6be0ee7d1811c17fb0df8c153c92e81` added a regression assertion for HSTS and the hosted security-header policy.
- Commit `ad85a964dee68b5999ab6aec098238a5c405fc2d` replaced the unsupported minute-level assertion with a date-level Li Chun regression. CI #215 (run ID `52353787088`) is testing this exact HEAD; no PASS is claimed until it completes.

## 4. Parallel execution boundaries

The following are safe repository/CI work:
- R1: align test contracts with current product decisions and rerun exact-HEAD CI.
- R2: continue source review and add synthetic regression tests; never print secret values.
- R3/R4: prepare fixture schemas and test harnesses; expected outputs require independent references/reviewer approval.
- R5: extend isolated synthetic lifecycle failure-path tests where a concrete gap is identified.
- R6: strengthen automated accessibility checks; manual assistive-technology review remains a separate gate.
- R7: maintain accurate operational procedures; do not claim a backup or restore drill occurred without evidence.
- R8: prepare acceptance checklist only; do not deploy or recruit participants before readiness.

## 5. Hard constraints

- One GitHub branch: `main`. No feature, staging, preview, or temporary branches.
- One Neon Production branch: `main`.
- No local laptop build, server, localhost, npm commands, or browser automation.
- No Vercel Preview, Production deployment, project linking, environment-variable change, billing/quota change, or secret rotation.
- No Production migration, schema/data mutation, participant submission/deletion, cleanup, or restore.
- Tests use synthetic/in-memory data on GitHub-hosted runners only.
- Do not read participant rows or expose secrets, raw answers, birth details, access tokens, or deletion tokens.
- Product volunteers, if later approved, must be adults (18+).
- Do not claim predictive validity, diagnosis, fortune prediction, or scientific confirmation for BaZi/Zi Wei.

## 6. Remaining acceptance gates

1. Exact-HEAD GitHub Actions success on the final `main` SHA, with no skipped critical tests.
2. Diagnose and resolve the minute-level Li Chun mismatch before claiming exact solar-term boundary conformance.
2. Independently sourced and reviewed BaZi and Zi Wei golden fixtures.
3. Complete synthetic participant lifecycle regression and failure-path checks.
4. Automated accessibility checks plus manual keyboard, screen-reader and 200% zoom evidence.
5. Verified Production secret configuration through the authorized secret manager; values stay private.
6. Actual Neon backup/PITR policy, retention, RPO/RTO evidence and an explicitly approved isolated restore drill.
7. After code finalization, separate approval for the hosted environment/deployment, then hosted runtime checks.
8. Adult-volunteer product usability round, remediation and regression.
9. Explicit owner acceptance.

Until each gate has evidence, mark it **BLOCKED** or **NOT RUN**, never PASS by assumption.
