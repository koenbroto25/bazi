# Finalization Sprint — BaZi Intelligence

**Updated:** 28 December 2026  
**Repository:** `koenbroto25/bazi`  
**Canonical branch:** `main` only  
**Execution:** parallel workstreams; one integrated acceptance sequence  
**Execution environment:** GitHub-hosted runners only. Never build, serve, or test on the owner's laptop.

## 1. Decision

**NOT READY FOR RELEASE.** Repository work is progressing, but R1's repaired test has not yet been verified by a new exact-HEAD Actions run. R3/R4 require independent convention references and qualified review. R6 has manual accessibility checks outstanding. R7 requires owner-controlled Neon plan/backup evidence and an approved isolated restore target. R8 requires an approved hosted runtime, adult-volunteer usability evidence, and explicit owner acceptance.

Do not equate a green CI run with product acceptance.

## 2. R1–R8 execution matrix

| ID | Workstream | Current result | Evidence / remaining gate |
|---|---|---|---|
| R1 | CI repair | **CODE FIX COMMITTED; CI PENDING** | CI #205 failed at `tests/operations-contract.test.js:44`: the assertion expected migration 0002 to be unapplied, contradicting the current runbook. Updated the test to match the applied Production migration and participant-only MVP. Commit `0cb72392fad548d03e9a220d65bd0314b2568bbf`; subsequent header/test commits are on main. Need an exact-HEAD successful Actions run. |
| R2 | Security & secrets | **CODE REVIEW / HARDENING COMMITTED; LIVE CONFIG BLOCKED** | Reviewed request identity, participant HMAC, AES-256-GCM, origin checks, bounded JSON, rate limits, safe logging, CSP and browser headers. Added HSTS to Vercel response headers and a contract assertion. Production secret values and hosting configuration are not accessible for safe verification and must not be copied into chat or Git. |
| R3 | BaZi engine QA | **PARTIAL; INDEPENDENT CONFORMANCE BLOCKED** | Existing deterministic engine/version tests exist. Required Li Chun, solar-term month and historical-timezone reference cases still need independently sourced expected values and reviewer sign-off. Do not fabricate golden outputs. |
| R4 | Zi Wei engine QA | **PARTIAL; INDEPENDENT CONFORMANCE BLOCKED** | Existing engine structure, 12-palace and timeIndex coverage exist. Lunar-year/leap-month, age/decadal and major-star/Four-Transformations fixtures require independently reviewed reference calculations. |
| R5 | Participant lifecycle | **AUTOMATED COVERAGE EXISTS; EXACT-HEAD REGRESSION PENDING** | Existing synthetic coverage includes encrypted submission, access/export/correction/deletion, draft save/recovery/token rotation/expiry and retention cleanup. Latest CI #205 had these relevant checks passing, but one unrelated stale operations assertion failed the overall suite. Re-run all tests after the repair. |
| R6 | UX & accessibility | **AUTOMATED CONTRACTS EXIST; MANUAL REVIEW BLOCKED** | Static checks cover language, landmarks, labels, progress/status semantics, focus visibility, reduced motion and browser storage. Prior CI #193 reports keyboard/responsive Chromium journeys. Screen-reader and 200% zoom review remain unverified; do not mark complete. |
| R7 | Operations | **RUNBOOK DOCUMENTED; EXTERNAL EVIDENCE BLOCKED** | Runbook records required secrets, migration 0002 status, backup/PITR verification, RPO/RTO and isolated restore steps. Actual Neon plan/retention evidence and restore drill remain unverified. No Production mutation or restore is authorized. |
| R8 | Acceptance | **BLOCKED / NOT RUN** | No verified hosted URL/deployed SHA, no adult-volunteer usability round, and no owner acceptance. Deployment is explicitly prohibited until finalization evidence is reviewed and deployment is separately approved. |

## 3. Latest verified repository facts

- Repository default branch is `main`; branch search returned only `main`.
- CI #205 ran on commit `121ad7e51f917f17d23c2f486c3e2f75a6347fb2`: 70 passed, 1 failed, 0 skipped.
- The sole failure was the stale runbook contract assertion at `tests/operations-contract.test.js:44`, not an engine calculation or participant lifecycle failure.
- Commit `0cb72392fad548d03e9a220d65bd0314b2568bbf` corrected that contract.
- Commit `e7eec8fefccd6d8533037fe7def9fee6e9c28b16` added HSTS to `vercel.json`.
- Commit `0375afd1c6be0ee7d1811c17fb0df8c153c92e81` added a regression assertion for HSTS and the hosted security-header policy.
- The GitHub Actions connector has not yet returned a run for the repaired HEAD; therefore no post-fix CI PASS is claimed.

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
2. Independently sourced and reviewed BaZi and Zi Wei golden fixtures.
3. Complete synthetic participant lifecycle regression and failure-path checks.
4. Automated accessibility checks plus manual keyboard, screen-reader and 200% zoom evidence.
5. Verified Production secret configuration through the authorized secret manager; values stay private.
6. Actual Neon backup/PITR policy, retention, RPO/RTO evidence and an explicitly approved isolated restore drill.
7. After code finalization, separate approval for the hosted environment/deployment, then hosted runtime checks.
8. Adult-volunteer product usability round, remediation and regression.
9. Explicit owner acceptance.

Until each gate has evidence, mark it **BLOCKED** or **NOT RUN**, never PASS by assumption.
