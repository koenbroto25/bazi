# Operations, Security, Backup & Incident Runbook

**Runtime:** hosted serverless API + isolated PostgreSQL for test; Production configuration remains separately gated  
**Product scope:** participant-only beta. No administrator accounts, administrator roles, admin workspace, or admin API are part of the current MVP.  
**Status:** migration 0002 is applied to Neon Production `main`; runtime secrets, backup/PITR evidence and restore drill remain external release gates.

## 1. Required runtime secrets

| Variable | Requirement | Purpose |
|---|---|---|
| DATABASE_URL | Approved Neon connection string | Persistence |
| DATA_ENCRYPTION_KEY_HEX | 32 random bytes as 64 hex characters | AES-256-GCM payload encryption |
| DELETE_TOKEN_HMAC_SECRET | Independent high-entropy secret | Deletion-token digests |
| PARTICIPANT_TOKEN_HMAC_SECRET | Independent secret, at least 32 bytes | Participant access, draft recovery and rate-limit identity digests |
| CRON_SECRET | High-entropy bearer secret | Expiry cleanup |

No administrator token or role secret is required.

Create each secret only through an approved secure secret-generation/password-manager facility and enter it directly into the authorized hosting secret manager. Do not generate, paste, or store Production secrets on the user's laptop. Never put secret values in Git, issue comments, logs, screenshots or chat. Any test-environment secrets must be separate from Production secrets and scoped to an isolated non-production database.

**Rotation impact**
- Rotating `DATA_ENCRYPTION_KEY_HEX` without versioned re-encryption makes existing ciphertext unreadable.
- Rotating `DELETE_TOKEN_HMAC_SECRET` invalidates deletion credentials.
- Rotating `PARTICIPANT_TOKEN_HMAC_SECRET` invalidates participant access and draft recovery credentials and resets rate-limit digests.

## 2. Participant-only access model

There are no administrator accounts or administrator roles in this MVP.

- A participant receives a high-entropy access credential and a separate deletion credential after a successful submission.
- The access credential allows that participant to access/export and correct their own record, or withdraw/delete it.
- The deletion credential allows deletion of that participant's record.
- Draft recovery uses a separate opaque recovery code, rotated after successful recovery.
- There is no API for searching, listing or decrypting all participant records.
- Operational health is exposed only through the minimal `/api/health` readiness endpoint; it does not expose participant records.

This is a deliberate MVP simplification, not a claim that administrator operations are complete. Administrator roles may be reconsidered only after the participant product has passed its trial and acceptance checks.

## 3. Rate limiting, audit and monitoring

- Assessment, deletion, draft and participant-rights routes have bounded route-specific limits.
- Client identity uses the hosting adapter's trusted client IP; arbitrary caller-supplied `X-Forwarded-For` is not trusted.
- Missing trusted IP or unavailable rate-limit storage fails closed in Production.
- Identity keys are HMACed before storage; raw IPs are not stored by this application.
- Rate-limit buckets expire and are removed by the protected cleanup endpoint.
- Audit records contain only event type, actor type (`participant` or `system`), target category, outcome and timestamp. Never add participant IDs, IP addresses, tokens, birth details, raw answers or request bodies.
- Runtime logs must contain only safe event names, status classes and aggregate counts. Do not log payloads or raw exception messages.

The health endpoint is a readiness indicator, not a full database integrity check.

## 4. Backup policy and isolated restore drill

### Production backup configuration — owner action required

1. Open the exact Neon project and branch `main`.
2. Verify the active plan's PITR availability, retention window, restore-point granularity and limitations.
3. Record the approved backup policy, actual RPO and RTO. Do not invent values; they depend on the active Neon plan and owner requirements.
4. Confirm who may create restore branches and access encrypted backup artifacts.
5. Record the policy version and responsible operator in a private operations register.

No backup guarantee is claimed until the actual Neon plan/configuration is checked.

### Restore drill — not executed

1. Obtain explicit owner approval and provision a disposable non-production target.
2. Select a restore point and record source/target identifiers without exposing credentials.
3. Restore to the isolated target only. Never overwrite Production as a test.
4. Verify schema, migrations, indexes, constraints, synthetic row counts and ciphertext integrity.
5. Verify decryption only with the intended key version in the isolated environment.
6. Measure recovery duration and actual data-loss window; compare them with approved RPO/RTO.
7. Remove the disposable target and retain a redacted evidence report.

Documentation is not a completed restore drill. This remains a release gate.

## 5. Incident response

### Triggers
- Suspected exposure of participant data, encryption keys or participant credentials.
- Unexpected deletion/retention behavior or inability to decrypt records.
- Abuse causing sustained service degradation or database risk.

### Response
1. **Contain:** pause the affected endpoint/cron through approved hosting controls.
2. **Assess:** determine affected components, time window and data categories. Do not export full participant rows to investigate.
3. **Protect participants:** use an approved private communication process. Do not post personal details in public repository issues.
4. **Rotate:** rotate affected credentials. Encryption-key rotation requires a versioned re-encryption plan.
5. **Recover:** restore to an isolated target first; obtain owner approval before any Production recovery.
6. **Review:** document timeline, cause, scope, decisions, notifications, remediation, regression coverage and owner sign-off.

Evidence must exclude raw IPs, credentials, birth data, raw answers and decrypted payloads.

## 6. Migration and release gates

- Migration `db/migrations/0002_participant_operations.sql` contains participant access hashes, encrypted drafts, encrypted correction versions, HMACed rate-limit buckets and metadata-only audit events.
- Migration `0002_participant_operations.sql` was applied successfully to Neon Production branch `main` on 28 December 2026. Post-apply catalog verification confirmed both new columns and all four new tables.
- Production still requires all listed runtime secrets, including `PARTICIPANT_TOKEN_HMAC_SECRET`, and the approved Neon connection string before participant persistence can become ready.
- Vercel deployment and environment changes remain gated on the final code/CI review, secure Production environment configuration and explicit release approval.
