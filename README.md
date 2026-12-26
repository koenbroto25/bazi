# BaZi Intelligence Platform

A lightweight, zero-paid-API web application for an adult volunteer beta:

- IPIP-BFM-50 Bahasa Indonesia personality assessment.
- Deterministic BaZi and Zi Wei Dou Shu chart calculation in the backend, only when participants explicitly consent to birth-data processing.
- Encrypted, pseudonymous storage in a dedicated Neon PostgreSQL project.
- No LLM, paid AI API, hosted astrology API, analytics tracker, or third-party user login.

This beta is application usability/technical testing only. It is **not** a formal research study and does not establish whether BaZi or Zi Wei Dou Shu can predict personality. Beta records are retained for no more than 30 days for product QA and then deleted; do not treat beta submissions as a later confirmatory research dataset.

## Status

Application foundation and participant flow are being implemented. Do not deploy to Vercel or invite real participants until automated checks, database setup, privacy/security checks and the product-owner acceptance gate are complete.

## Stack

- Static HTML/CSS/JavaScript participant UI.
- Node.js 22 API handlers (Vercel Functions compatible).
- Neon PostgreSQL through `@neondatabase/serverless`.
- `@openfate/bazi-engine@2.2.0`.
- `iztro@2.7.1`.
- Node's built-in crypto and test runner.

## Local setup

1. Install Node.js 22.12 or newer.
2. Copy `.env.example` to `.env`.
3. For a UI/scoring-only local preview, keep `ALLOW_IN_MEMORY_DEV=true`. This stores only in process memory and is cleared when the server stops.
4. Once the dedicated Neon schema is ready, add `DATABASE_URL`, `DATA_ENCRYPTION_KEY_HEX` (64 hex characters), and `DELETE_TOKEN_HMAC_SECRET`.
5. Run:

```bash
npm install
npm test
npm run dev
```

Then open http://localhost:3000.

Do not put real volunteer data in local development. Use synthetic test inputs only.

## Neon database

The schema migration is `db/migrations/0001_initial.sql`. The production project is separate from all other applications. It must use only its default `main` branch. Never reuse another app's Neon project or commit a connection string to Git.

## Participant and data rules

- Initial beta audience is adults aged 18+ only.
- Personality consent and birth-chart consent are separate.
- A participant can take the personality assessment without sending birth data.
- Birth data and chart features are encrypted at application level before storage.
- No name, email, phone number, IP address, or analytics identifier is collected by this MVP.
- Each submission receives a one-time deletion token.
- Beta data is separated from formal research data and expires after 30 days.
- The application displays Big Five results only; it does not display a fortune reading or chart-to-personality match score.
- Results are self-report descriptions, not clinical diagnoses.

## Instrument and attribution

The 50 items are from the public-domain IPIP Big-Five Factor Markers, using the Bahasa Indonesia translation provided by Hanif Akhtar:
https://ipip.ori.org/IndonesianBFM.htm

The app credits the translation and links to the source. The response anchors shown in this beta are clearly marked for review before formal study; do not treat beta usability scores as a validated new norm.

## Deployment

Vercel deployment is intentionally deferred. The application must pass CI, local testing, engine fixtures, database migration verification, privacy checks, and volunteer-beta acceptance before the owner approves deployment.

## Research documents

- [Application roadmap](docs/APP_ROADMAP.md)
- [Engine decisions and calculation conventions](docs/ENGINE_SELECTION_AND_CONVENTIONS.md)
- [Research protocol (preserved; not activated)](docs/RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)
- [BaZi and Zi Wei reference (preserved)](docs/BAZI_INTELLIGENCE_REFERENCE.md)
