# BaZi Intelligence Platform

A lightweight, zero-paid-API web application for an adult volunteer beta:

- IPIP-BFM-50 (Goldberg 1992 Big-Five markers), using the Hanif Akhtar Bahasa Indonesia translation and our internal, versioned deterministic scoring engine.
- Deterministic BaZi and Zi Wei Dou Shu chart calculation in the backend, only when participants explicitly consent to birth-data processing.
- Encrypted, pseudonymous storage in a dedicated Neon PostgreSQL project.
- No LLM, paid AI API, hosted astrology API, analytics tracker, or third-party user login.

This beta is application usability/technical testing only. It is **not** a formal research study and does not establish whether BaZi or Zi Wei Dou Shu can predict personality. Beta records receive a 30-day expiry timestamp. After deployment, a daily cleanup job removes expired records when CRON_SECRET is configured; participants can also delete records earlier with their one-time token. Product-volunteer submissions and feedback are for usability/technical improvement only; do not treat them as a later confirmatory research dataset.

## Status

The current project phase is application development, not research execution. Application finalization uses GitHub-hosted CI runners for remote automated tests during development. No Vercel Preview, staging, or Production deployment is permitted before the application is final and the owner explicitly approves deployment. Runtime checks that require a deployed URL remain post-finalization release gates. ONLINE ONLY: never run, build, serve, or test this application on the user's laptop; never use localhost. The laptop may only open the approved hosted test URL as a browser client. Research hypotheses, statistical thresholds, power analysis, feature-admission rules, preregistration, and formal research governance are later-phase work and must not block application completion. Do not publish or invite product volunteers until the application is safe and ready for controlled usability testing.

## Participant experience

The participant interface uses a restrained contemporary editorial style: forest-green and neutral surfaces, a lime accent, clear typography, responsive cards, and touch-friendly controls. The questionnaire contains five statements per section across ten sections. Participants can review every selected answer and edit a section before submission. Responses remain in page memory and are not sent until the explicit submission step.

See [Participant UX Specification](docs/PARTICIPANT_UX_SPEC.md) for the journey, accessibility requirements and acceptance checklist.

The encrypted beta submission bundle stores Big Five outputs and, when separately consented, both BaZi and Zi Wei chart features with independent engine statuses and version provenance. The participant API returns only the calculation results needed for that participant's current result screen; raw answers and birth details remain in the encrypted stored payload. See [Database Data Model](docs/DATABASE_DATA_MODEL.md) for the exact payload contract and current scope.

## Stack

- Static HTML/CSS/JavaScript participant UI.
- Node.js 22 serverless API handlers deployed on Vercel; no always-on application server is required.
- Neon PostgreSQL through `@neondatabase/serverless`.
- `@openfate/bazi-engine@2.2.0`.
- `iztro@2.7.1`.
- Node's built-in crypto and test runner.

## Application execution and testing

**ONLINE ONLY — NEVER ON THE USER'S LAPTOP.** Do not install dependencies, run npm, start server.js, execute tests, build or serve the application on the user's laptop. Do not use localhost. Repository and transient HTTP runtime smoke tests run only in GitHub Actions on remote runners, using synthetic/in-memory data. These checks do not create a public deployment or use Neon Production. Vercel Preview, staging, and Production deployment are all prohibited until the application is final and the owner explicitly approves. No local setup is required. GitHub Actions also runs pinned Playwright/Chromium headless tests on Ubuntu 24.04 for keyboard entry, four responsive viewport widths, Big Five-only submission, encrypted draft recovery/deletion, and separately consented BaZi + Zi Wei chart results/provenance; these flows use synthetic in-memory data only. CI #193 passed 70/70 tests at commit `1c52f2d41e213d2b9ba8ea29304c8e7efa10c780` ([run](https://github.com/koenbroto25/bazi/actions/runs/52313873418)).

## Neon database

A dedicated Neon Free project has been created for this application:

- Project name: `bazi-intelligence-beta`
- Project ID: `dark-dew-08749689`
- Region: `aws-ap-southeast-1` (Singapore)
- PostgreSQL: 17
- Database: `neondb`
- Default and only branch: `main`
- Migration `db/migrations/0001_initial.sql`: applied and verified.

**Online verification only:** do not run the Neon verification script or connect from the user's laptop. Connectivity and schema checks must run from approved remote CI or the hosted test environment against an isolated non-production database. Never use Neon Production for test execution. Migration 0002 remains unapplied to Production until separate explicit approval.

The schema migration is `db/migrations/0001_initial.sql`. Do not create preview branches or reuse any other application's Neon project. The GitHub Pages publishing workflow is not configured. Vercel is the production runtime target for static assets and serverless API handlers. The application is not to be deployed to Vercel before finalization and explicit owner approval. No live project URL is expected during the development phase. Do not create, link, or use another Vercel project as a substitute.

## Participant and data rules

- Initial beta audience is adults aged 18+ only.
- Personality consent and birth-chart consent are separate.
- A participant can take the personality assessment without sending birth data.
- Birth data and chart features are encrypted at application level before storage.
- The assessment does not request a name, email or phone number. The current MVP is participant-only and does not provide an administrator workspace or in-app support inbox. The application HMACs request IP identities for rate limiting and does not persist raw IP addresses in its own rate-limit table. Hosting/database providers may process operational metadata under their own policies; no analytics tracker is installed.
- Each submission receives a one-time deletion token.
- Beta data is separated from formal research data and receives a 30-day expiry timestamp; automatic cleanup is activated only after deployment and CRON_SECRET setup.
- Participant results display Big Five scores and, only after separate chart consent, available structured BaZi and Zi Wei engine outputs with independent status, engine versions, feature schema, convention profiles and time-quality provenance. The app does not present a chart-to-personality match score, psychological interpretation, fortune prediction, or claim of scientific validity.
- Results are self-report descriptions, not clinical diagnoses.

## Modern personality scoring engine

The personality scoring code is implemented in `lib/personality.js`; it is not a third-party npm package. The questionnaire and scoring direction follow the IPIP 50-item Big-Five marker translation credited to Hanif Akhtar. See [Personality Measurement Engine](docs/PERSONALITY_MEASUREMENT_ENGINE.md) for full provenance and validation boundaries.

## Instrument and attribution

The 50 items are from the public-domain IPIP Big-Five Factor Markers, using the Bahasa Indonesia translation provided by Hanif Akhtar:
https://ipip.ori.org/IndonesianBFM.htm

The app credits the translation and links to the source. The response anchors shown in this beta are clearly marked for review before formal study; do not treat beta usability scores as a validated new norm.

## Deployment and online test environment

The full application requires protected backend compute for Node API handlers, BaZi/Zi Wei calculation, encrypted Neon persistence, participant rights and cleanup. No remote Vercel test deployment is authorized before finalization. Development verification runs in GitHub Actions only. After the product is final, deployment still requires explicit owner approval; do not create/link a replacement project, change environment variables, or consume paid resources before that approval. Do not use GitHub Pages as a substitute for the backend. Never place Neon credentials or encryption secrets in browser code. See `docs/APP_ROADMAP.md` and `docs/COST_MODEL.md`.

## Project operating documents
- [Parallel application finalization sprint](docs/FINALIZATION_SPRINT.md)

- [Application roadmap](docs/APP_ROADMAP.md)
- [Vercel + Neon production verification](docs/VERCEL_NEON_PRODUCTION_VERIFICATION.md)
- [P1 implementation design](docs/P1_IMPLEMENTATION_DESIGN.md)
- [Operations, security, backup and incident runbook](docs/OPERATIONS_SECURITY_RUNBOOK.md)
- [Retired local verification runbook — superseded; do not execute](docs/WINDOWS_NEON_VERIFICATION_RUNBOOK.md)
- [Research protocol BZI-RP-001](docs/RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)
- [Research traceability matrix](docs/RESEARCH_TRACEABILITY_MATRIX.md)
- [Research data dictionary](docs/RESEARCH_DATA_DICTIONARY.md)
- [Chart feature dictionary](docs/CHART_FEATURE_DICTIONARY.md)
- [Statistical analysis plan](docs/STATISTICAL_ANALYSIS_PLAN.md)
- [Chart convention and conformance QA plan](docs/CHART_CONVENTION_QA_PLAN.md)
- [Research data governance plan](docs/RESEARCH_DATA_GOVERNANCE.md)
- [Preliminary literature and evidence review](docs/RESEARCH_LITERATURE_REVIEW.md)
- [Zero-cost model and hosting guardrails](docs/COST_MODEL.md)
- [Engine decisions and calculation conventions](docs/ENGINE_SELECTION_AND_CONVENTIONS.md)
- [Personality measurement engine](docs/PERSONALITY_MEASUREMENT_ENGINE.md)
- [Participant UX specification](docs/PARTICIPANT_UX_SPEC.md)
- [BaZi and Zi Wei reference](docs/BAZI_INTELLIGENCE_REFERENCE.md)