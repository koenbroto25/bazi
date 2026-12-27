# BaZi Intelligence Platform

A lightweight, zero-paid-API web application for an adult volunteer beta:

- IPIP-BFM-50 (Goldberg 1992 Big-Five markers), using the Hanif Akhtar Bahasa Indonesia translation and our internal, versioned deterministic scoring engine.
- Deterministic BaZi and Zi Wei Dou Shu chart calculation in the backend, only when participants explicitly consent to birth-data processing.
- Encrypted, pseudonymous storage in a dedicated Neon PostgreSQL project.
- No LLM, paid AI API, hosted astrology API, analytics tracker, or third-party user login.

This beta is application usability/technical testing only. It is **not** a formal research study and does not establish whether BaZi or Zi Wei Dou Shu can predict personality. Beta records receive a 30-day expiry timestamp. After deployment, a daily cleanup job removes expired records when CRON_SECRET is configured; participants can also delete records earlier with their one-time token. Product-volunteer submissions and feedback are for usability/technical improvement only; do not treat them as a later confirmatory research dataset.

## Status

The current project phase is application development, not research execution. Application finalization requires Vercel serverless deployment verification; Neon schema/connectivity verification; browser, mobile, accessibility, security and privacy QA; usability testing with adult product volunteers in an approved environment; feedback-driven fixes; regression testing; and explicit product-owner acceptance. Local laptop execution is an optional developer diagnostic, not a production gate. Research hypotheses, statistical thresholds, power analysis, feature-admission rules, preregistration, and formal research governance are later-phase work and must not block application completion. Do not publish or invite product volunteers until the application is safe and ready for controlled usability testing.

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

## Optional local developer setup

Local execution is only for reproducing defects and running the repository test suite; it is not required for production runtime or acceptance. Production uses Vercel serverless functions and Neon.

1. Install Node.js 22.12 or newer.
2. Copy `.env.example` to `.env`.
3. For a UI/scoring-only local preview, keep `ALLOW_IN_MEMORY_DEV=true`. This stores only in process memory and is cleared when the server stops.
4. For persistent local testing, set `DATABASE_URL`, `DATA_ENCRYPTION_KEY_HEX` (64 hex characters), and `DELETE_TOKEN_HMAC_SECRET` in the private `.env` file.
5. Run:

```bash
npm ci
npm test
npm run dev
```

Then open http://localhost:3000.

Do not put real volunteer data in local development. Use synthetic test inputs only.

## Neon database

A dedicated Neon Free project has been created for this application:

- Project name: `bazi-intelligence-beta`
- Project ID: `dark-dew-08749689`
- Region: `aws-ap-southeast-1` (Singapore)
- PostgreSQL: 17
- Database: `neondb`
- Default and only branch: `main`
- Migration `db/migrations/0001_initial.sql`: applied and verified.

For local persistent testing:
1. Copy `.env.example` to `.env`.
2. Copy the project connection string from the Neon console into `DATABASE_URL`. Use the `main` branch and `neondb` database. Never commit this value.
3. Generate a 32-byte encryption key with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and put it in `DATA_ENCRYPTION_KEY_HEX`.
4. Generate a separate deletion-token secret with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"` and put it in `DELETE_TOKEN_HMAC_SECRET`.
5. Set `ALLOW_IN_MEMORY_DEV=false` when using Neon. Keep secrets only in local `.env` or the hosting provider's protected environment settings.
6. Run `npm run db:verify` to confirm connectivity and the expected table without reading or writing participant data.

The schema migration is `db/migrations/0001_initial.sql`. Do not create preview branches or reuse any other application's Neon project. The GitHub Pages publishing workflow is not configured. Vercel is the production runtime target for static assets and serverless API handlers. The owner reports that the application is deployed there. Automated inspection in this session could not identify the BaZi project under the connected Vercel team, so the live project identity, deployed commit SHA, Production environment variables, and live health/header responses still need verification. Do not use another Vercel project as a substitute.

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

## Deployment

GitHub Pages is the preferred option for publishing a static frontend, but the full application is not Pages-only compatible: the current Node API handlers, BaZi/Zi Wei calculation, encrypted Neon persistence, deletion endpoint, and cleanup require protected backend compute. No Pages publishing workflow or backend provider has been configured, and no deployment is authorized. Never place Neon credentials or encryption secrets in browser code. See `docs/APP_ROADMAP.md` and `docs/COST_MODEL.md`.

## Project operating documents

- [Application roadmap](docs/APP_ROADMAP.md)
- [Vercel + Neon production verification](docs/VERCEL_NEON_PRODUCTION_VERIFICATION.md)
- [P1 implementation design](docs/P1_IMPLEMENTATION_DESIGN.md)
- [Operations, security, backup and incident runbook](docs/OPERATIONS_SECURITY_RUNBOOK.md)
- [Optional local developer smoke test](docs/WINDOWS_NEON_VERIFICATION_RUNBOOK.md)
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