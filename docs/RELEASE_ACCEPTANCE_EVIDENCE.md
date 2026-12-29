# R3–R8 Release Acceptance Evidence Register

Repository: koenbroto25/bazi  
Canonical branch: main only  
Rule: A checklist or CI pass is not evidence of an external action. Keep each gate BLOCKED until its evidence is recorded by the authorized operator/reviewer.

## R3 — BaZi engine conformance

- [x] Deterministic engine/version fixture.
- [x] Date-level Li Chun regression on 3 and 5 February 2024.
- [ ] Resolve the 4 February 2024 minute-level Li Chun mismatch; record selected time basis, source timestamp precision, timezone conversion, and engine behavior.
- [ ] Add independently sourced fixtures for solar-term month boundaries.
- [ ] Add reviewed historical timezone fixtures for supported birth-date range.
- [ ] Obtain independent specialist review of the convention profile and expected outputs.

## R4 — Zi Wei engine conformance

- [x] All 13 local timeIndex mappings exercise the chart adapter.
- [x] Assert 12 unique palace indices and names, palace metadata, star groups, and transformation extraction consistency.
- [ ] Independently reviewed fixtures for lunar-year boundary and leap-month behavior under pinned options.
- [ ] Independently reviewed fixtures for age/decadal boundaries.
- [ ] Independently reviewed major-star placements and Four Transformations.
- [ ] Record reviewer role, reference source/version, convention options, and fixture approval.

## R5 — Participant lifecycle

- [x] Synthetic consent, submission, export/access, correction, withdrawal and deletion coverage.
- [x] Draft consent, save, recovery, token rotation, replay rejection and deletion coverage.
- [ ] Add/verify invalid credential and cross-participant isolation regression.
- [ ] Verify retention cleanup behavior in isolated synthetic CI only; no Production cleanup test.

## R6 — Accessibility and participant UX

- [x] Static Indonesian-language, landmarks, skip-link, label, progress/status, focus-visible, reduced-motion, and storage contracts.
- [x] GitHub-hosted Playwright keyboard-entry and 320/390/768/1280px responsive journey.
- [ ] Manual keyboard-only review on deployed candidate after separate deployment approval.
- [ ] Screen-reader review with named browser/OS/assistive-technology versions.
- [ ] Actual browser 200% zoom review and evidence of no loss of content/functionality.
- [ ] Real-device review and defect remediation/regression.

## R7 — Operations and recovery

- [x] Runbook documents required secret names and handling, migration state, backup/PITR questions, RPO/RTO recording, and isolated restore procedure.
- [ ] Authorized owner records active Neon plan, PITR availability, retention and restore-point granularity.
- [ ] Owner approves RPO/RTO targets and responsible operators.
- [ ] Explicit approval for an isolated disposable restore target.
- [ ] Restore drill report records duration, data-loss window, schema/index/constraint checks, synthetic row counts and ciphertext integrity.
- [ ] No Production restore or mutation is part of this checklist.

## R8 — Product acceptance

- [x] Acceptance sequence and evidence fields prepared.
- [ ] Owner separately approves Vercel project/runtime inspection and any deployment.
- [ ] Record deployed SHA and compare it with accepted main SHA.
- [ ] Adult volunteers (18+) complete a consented usability round.
- [ ] Record anonymized findings, prioritize defects, remediate and rerun regression.
- [ ] Owner explicitly signs acceptance after reviewing evidence.

## Evidence record template

| Field | Value |
|---|---|
| Date/time (with timezone) | Pending |
| GitHub main SHA | Pending |
| CI run URL and conclusion | Pending for each new candidate |
| Independent reviewer and role | Pending |
| Reference source/version | Pending |
| Browser / OS / device | Pending |
| Assistive technology and version | Pending |
| Neon plan / PITR retention evidence location (private) | Pending |
| Approved RPO / RTO | Pending |
| Isolated restore report location (private) | Pending |
| Deployed SHA / URL (only after approval) | Not deployed |
| Adult usability round and remediation record | Not run |
| Owner acceptance | Not granted |

Do not place secrets, participant identifiers, birth details, raw answers, access/deletion tokens, or private operational credentials in this repository.
