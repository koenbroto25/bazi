# P1 Implementation Design — Vercel + Neon

**Status:** Core participant/backend controls implemented in code; production migration, secret configuration, restore drill and live runtime verification remain open.  
**Runtime:** Vercel serverless functions and Neon PostgreSQL. No always-on backend process.

## 1. Design principles

1. Keep participant payloads server-side and application-encrypted before persistence.
2. Never store questionnaire answers or birth details in cleartext browser storage, URLs, analytics, logs or support tickets.
3. Keep APIs stateless between invocations; persist through Neon only.
4. Mutations must be same-origin, bounded, validated, idempotent where appropriate and rate-limited at a trusted edge boundary.
5. Avoid a new vendor, always-on worker, identity provider or paid API without an explicit product decision.
6. Separate participant operations from research data and admin operations.
7. Production schema changes require a reviewed migration and explicit approval before application.

## 2. Safe questionnaire resume

### Proposed model

- Add a separate beta_drafts table; do not mix incomplete drafts with completed beta_submissions.
- Persist only after separate explicit draft-save consent. Assessment consent is not automatically consent to retain an incomplete draft.
- Encrypt the complete draft payload with the existing application encryption boundary before it reaches Neon.
- Issue a cryptographically random, high-entropy resume credential once. Store only its HMAC hash in Neon.
- Browser persistence may contain only an opaque credential, never answers or birth details. Prefer a participant-controlled recovery code; if browser-held credentials are selected, document XSS/session exposure and provide opt-out.
- Proposed expiry: 24 hours. Rotate the credential after successful recovery and delete the prior draft atomically.
- On completion, atomically transition the draft to a completed submission or delete the draft after successful final submission. On withdrawal/expiry, delete the encrypted draft.
- Do not reveal whether an arbitrary credential exists; use uniform errors.

### API contract

- POST /api/draft: validate consent, partial-answer schema and size; create/update encrypted draft; return one-time recovery credential.
- POST /api/draft/recover: verify credential, return decrypted draft only after verification, rotate credential.
- DELETE /api/draft: delete by verified credential.
- Scheduled cleanup removes expired drafts separately from completed-submission retention.

### Required tests

Consent absent/revoked; invalid/replayed credential; tampered ciphertext; expired draft; partial-answer validation; duplicate save/idempotency; credential rotation; successful completion; concurrent recovery; deletion; no cleartext persistence; no payload/token in logs; rate limiting.

## 3. Birth location and time-zone normalization

- Retain participant-entered city/area and country as human-readable provenance.
- Resolve to an IANA time-zone identifier through a reviewed, versioned place-to-time-zone dataset or a deliberately selected geocoding provider. Do not infer a zone from city text alone.
- Persist the selected/resolved IANA identifier and source/version with the encrypted birth payload.
- Ambiguous place names require participant confirmation; never silently select.
- Validate historical civil-time offsets using the IANA time-zone database at the birth date, not today's UTC offset.
- Keep the resolved zone visible and editable. Explain that civil-time conversion is not a true-solar-time correction.
- Test WIB/WITA/WIT, border locations, historical offset changes, ambiguous cities, invalid places and relevant DST transitions.

## 4. Participant rights and support

- Keep the existing one-time deletion-token path.
- Add a published privacy/support route for access, export, correction, withdrawal and technical support.
- Do not request name, email, full birth details, raw answer set or deletion token in ordinary support messages.
- For data-rights requests, use a separate high-entropy participant credential or proof-of-control flow. Do not build a public participant-ID lookup.
- Generate structured export only after proof of control; decrypt only the requested participant payload and never log export contents.
- Correction should create a versioned replacement with an audit event, not silently overwrite evidence.
- Withdrawal should revoke further processing and delete the associated record according to the declared retention policy.
- Keep support metadata separate from assessment payloads and define support-ticket retention.

## 5. Operational readiness

- Rate limiting: prefer Vercel Firewall/edge controls if available in the selected plan; otherwise use a Neon-backed atomic counter with bounded TTL and correct transaction semantics. Never trust arbitrary forwarded-IP headers unless Vercel's trusted proxy contract is verified.
- Protect /api/cleanup with CRON_SECRET; authorize before database access.
- Backups: document Neon PITR/backup availability, retention, RPO/RTO, least-privilege access and restore drill.
- Observability: aggregate status, latency, error class and counts only. Redact request bodies, birth details, answers, credentials, tokens and participant IDs.
- Incident runbook: containment, secret rotation, deletion requests, notification decision, recovery and post-incident review.
- Defer admin UI until real authentication and authorization exist. A hidden route or shared static password is not an admin boundary.

## 6. Delivery sequence

| Wave | Deliverable | Gate |
|---|---|---|
| P1-A | Confirm Vercel project identity, deployed SHA, Production env-name inventory, live health/header checks | Read-only production evidence |
| P1-B | Draft schema/API design review and migration tests against isolated disposable database | No production migration |
| P1-C | Implement draft API, encryption, TTL, recovery rotation and tests | Security/privacy review |
| P1-D | IANA timezone dataset/lookup decision and historical fixture tests | Convention review |
| P1-E | Participant access/export/correction/withdrawal/support workflows | Privacy and threat-model review |
| P1-F | Rate limits, monitoring redaction, backup/restore and incident procedures | Operations review |
| P1-G | Browser, keyboard, screen-reader and responsive QA | Critical/serious issues closed |
| P1-H | Approved synthetic end-to-end write test, adult product usability rounds, regression and owner acceptance | Explicit approval and evidence pack |

## 7. Implementation evidence and external gates

Implemented in repository code:
- Encrypted 24-hour draft persistence with separate consent, one-time recovery code, rotation on recovery/save, expiry cleanup, and optional encrypted birth data only when chart consent is active.
- Participant access/export, correction with encrypted version archive, withdrawal/deletion and separate deletion credential.
- IANA zone validation and historical wall-clock-to-UTC normalization; ambiguous/nonexistent local times are rejected. City-to-timezone geocoding is deliberately not automatic; participants must confirm the correct IANA zone.
- Role-gated owner/privacy/ops admin workspace and metadata-only role-attributed audit events.
- HMACed per-route rate limiting using trusted request IP, encrypted private support tickets, safe aggregate operations summary, and retention cleanup.
- Support UI and admin inbox/status workflow.

Still externally gated:
- Apply migration 0002 to Neon only after explicit owner approval; no production migration has been run.
- Configure `PARTICIPANT_TOKEN_HMAC_SECRET`, admin role token digests and all other production secrets in the correct Vercel project.
- Verify Vercel supplies a trusted `req.ip` property; the API fails closed if it does not.
- Confirm Neon PITR/backup guarantees, choose RPO/RTO, and perform a restore drill against an isolated target.
- Assign a human operator to monitor the support inbox; the app does not send email notifications.
- Confirm live browser, accessibility, privacy and serverless behavior after an approved deployment.

## 8. Explicit non-goals

No migration is applied, no Neon row is inserted/updated/deleted, no cleanup endpoint is invoked, no Vercel environment variable is changed, no deployment is triggered, and no participant or volunteer is contacted by this design document.


## 10. Scope decision — participant-only MVP (27 December 2026)

This section supersedes the earlier admin/support design notes above for the active MVP. The product has one application user category: participant. Do not implement owner/privacy/ops roles, administrator bearer tokens, an admin dashboard, or an in-app support inbox before the participant application has been run and accepted. Participant access and deletion credentials are scoped to the participant's own record and are not administrator roles. Keep the existing participant privacy controls, encryption, rate limiting, and metadata-only participant/system audit. Reconsider operational roles only after successful product trial and acceptance.
