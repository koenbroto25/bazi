# Database Data Model — BaZi Intelligence Beta

**Document ID:** BZI-DATA-MODEL-001  
**Version:** 1.0  
**Date:** 27 December 2026  
**Canonical database:** Neon project bazi-intelligence-beta, database neondb, branch main

## 1. Direct answer

The current MVP stores a complete encrypted submission bundle for the three calculation components:

1. Big Five / IPIP-BFM-50 scoring engine.
2. BaZi chart engine.
3. Zi Wei Dou Shu chart engine.

There is one PostgreSQL row per completed assessment in public.beta_submissions. Participant-level details are encrypted together as a versioned JSON payload using AES-256-GCM. The database does not store raw questionnaire responses, birth details, or individual chart features in plaintext columns.

This privacy-oriented beta storage design retains all results but is not yet a normalized research warehouse or a queryable analytics model.

## 2. Plaintext database columns

| Column | Purpose |
|---|---|
| participant_id | Random UUID for the beta record |
| created_at | Database creation timestamp |
| expires_at | 30-day beta expiry |
| consent_version | Version of the consent text |
| instrument_version | IPIP item-set version |
| chart_status | Aggregate chart outcome: not requested, calculated, or failed |
| crypto_version | Encryption envelope version |
| payload_ciphertext | Base64 AES-256-GCM ciphertext |
| payload_iv | Base64 96-bit GCM nonce |
| payload_auth_tag | Base64 GCM authentication tag |
| deletion_token_hash | Unique HMAC-SHA256 digest used for participant deletion |

Indexes cover participant primary key, deletion-token uniqueness, expiry, and descending creation time.

## 3. Encrypted submission payload

Payload schema version: BZI-BETA-SUBMISSION-V1.

The decrypted JSON bundle contains:

| Field | Contents |
|---|---|
| payloadSchemaVersion | Version of this encrypted payload contract |
| participantId, createdAt, expiresAt | Record provenance and retention timestamps |
| instrumentVersion | IPIP-BFM-50 Bahasa Indonesia item-set version |
| answers | All 50 item responses |
| personality | Five raw scores, means, item counts, descriptions, instrument citation/source, scoring version and internal scoring-engine version |
| birthChartConsent | Separate consent decision for chart processing |
| birthData | Validated chart inputs, retained only when separate chart consent is true |
| charts.featureSchemaVersion | Version of extracted chart-feature schema |
| charts.engineVersions | Exact pinned BaZi and Zi Wei engine versions |
| charts.conventionProfiles | Calculation convention version for each chart engine |
| charts.timeQuality | Birth-time boundary sensitivity metadata |
| charts.bazi | Four Pillars, Day Master, visible/hidden element counts, Ten Gods, Da Yun cycles, branch interactions, calendar and engine metadata |
| charts.ziwei | Solar/lunar date, time range, Ming/Shen palace branches, soul/body stars, Five-Element Bureau, 12 palaces, star groups, brightness and transformations |
| charts.engineStatus | Independent status for BaZi and Zi Wei |
| chartStatus / chartEngineStatus | Aggregate and per-engine execution status |

Big Five scoring always runs for a valid personality submission. Chart calculation runs only after separate chart consent. If one chart engine fails, the other can still complete; its successful feature output is retained. Each chart engine's status is recorded independently. Aggregate chart_status is calculated only when both chart engines succeed, failed when chart processing was requested but at least one engine fails, and not_requested when chart consent was not provided.

Chart output is a structured feature extraction from library results, not a byte-for-byte copy of each library's internal object. It preserves the documented MVP features and engine/convention provenance.

## 4. Security and lifecycle

- Sensitive payload JSON is encrypted with AES-256-GCM before database insertion.
- The 32-byte encryption key is supplied only through DATA_ENCRYPTION_KEY_HEX; production does not generate an ephemeral fallback.
- Deletion tokens are returned once; only their HMAC-SHA256 digest is stored.
- Beta rows have a 30-day expiry and are removed by the protected cleanup handler once hosting and the scheduled job are configured.
- The initial beta does not collect name, email address, or phone number as participant fields.
- Use synthetic birth details and response profiles for development/CI.

## 5. Participant operations schema added in migration 0002

Migration `db/migrations/0002_participant_operations.sql` defines:
- `access_token_hash` on completed submissions; only the HMAC digest is stored.
- `beta_submission_versions` for encrypted pre-correction versions; participant deletion/expiry also removes these versions.
- `beta_drafts` for separately consented encrypted partial answers and optional chart-consented birth data; 24-hour expiry and rotating one-time recovery digests.
- `api_rate_limits` for HMACed route/identity buckets with atomic counters and expiry.
- `support_tickets` for encrypted support messages and optional reply contacts with 30-day expiry.
- `operational_audit_events` for metadata-only events, actor role and outcome.

Completed records issue separate deletion and access credentials. The access credential supports full export, versioned correction, withdrawal and deletion. Raw credentials are returned once; only digests are persisted.

## 6. What is and is not complete

### Complete for MVP persistence
- A row can retain Big Five answers and results.
- The same encrypted row can retain both chart-engine outputs and their provenance.
- Per-engine chart statuses are retained, including partial success.
- Consent version, instrument version, encryption version, deletion digest, and expiry are recorded.
- AES-GCM round-trip and schema-contract tests validate the stored bundle.

### Remaining external/advanced gates
- Per-person SSO and named administrator identity; current admin access is role-scoped bearer-token authentication.
- Backup/PITR policy verification and an isolated restore drill; repository procedures do not substitute for Neon provider configuration or measured RPO/RTO.
- Normalized analytic tables or SQL-queryable trait/chart feature columns; these remain outside the application beta scope.
- Formal research data governance and a separate research export pipeline.

There is no admin endpoint to list or decrypt all participant submissions. Participant exports require the participant's own high-entropy access credential; admin APIs expose only aggregate counts and support tickets under role authorization.

## 7. Live database verification snapshot

The Neon main branch was inspected read-only on 27 December 2026:

- Project: bazi-intelligence-beta (dark-dew-08749689)
- Database: neondb; table: public.beta_submissions
- Primary key and required indexes/constraints: present
- Current row count: **0**
- Calculated-chart rows: **0**
- Failed-chart rows: **0**
- Big-Five-only rows: **0**

Zero records are expected before beta recruitment. Schema readiness must not be described as participant data already collected.

A read-only schema/count check is not the same as running npm run db:verify from the local application runtime with the private Neon DATABASE_URL. That local environment check remains a release gate.

## 8. Versioning policy

- Use a new payload schema version when changing the JSON contract incompatibly.
- Keep instrument, scoring, feature-schema, engine, convention, and encryption versions separate.
- Do not reinterpret historic records using a newer engine without a separately versioned recalculation record.
- Preserve synthetic fixtures for deterministic tests.

## MVP scope decision — no administrator roles

The active beta is participant-only. Administrator accounts, owner/privacy/ops roles, admin APIs, support-ticket inbox tables, and role-attributed audit data are deferred until after successful product trial and acceptance. Participant access/deletion/recovery credentials are scoped to the participant's own record and are not roles. The current audit actor type is limited to `participant` and `system`.
