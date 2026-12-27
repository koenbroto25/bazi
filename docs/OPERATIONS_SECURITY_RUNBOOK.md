# Operations, Security, Backup & Incident Runbook

**Runtime:** Vercel serverless + Neon PostgreSQL  
**Status:** Code controls and procedures are prepared; production configuration and restore evidence remain external release gates.  
**Safety:** Do not execute backup/restore commands against Production during product implementation. Restore drills require an owner-approved disposable target.

## 1. Required secrets

Set values only in the exact Vercel project/team and environment. Never put raw values in Git, issue comments, logs, screenshots or chat.

| Variable | Requirement | Purpose |
|---|---|---|
| DATABASE_URL | Approved Neon connection string | Persistence |
| DATA_ENCRYPTION_KEY_HEX | 32 random bytes as 64 hex characters | AES-256-GCM payload encryption |
| DELETE_TOKEN_HMAC_SECRET | Independent high-entropy secret | Deletion token digests |
| PARTICIPANT_TOKEN_HMAC_SECRET | Independent secret, at least 32 bytes | Participant access, draft recovery and rate-limit identity digests |
| CRON_SECRET | High-entropy bearer secret | Expiry cleanup |
| ADMIN_OWNER_TOKEN_SHA256 | SHA-256 digest of owner bearer token | Owner admin permissions |
| ADMIN_PRIVACY_TOKEN_SHA256 | SHA-256 digest of privacy bearer token | Support inbox and ticket handling |
| ADMIN_OPS_TOKEN_SHA256 | SHA-256 digest of ops bearer token | Aggregate operational summary |

Generate secrets in a trusted local terminal:

```bash
node -e "const c=require('node:crypto'); console.log(c.randomBytes(48).toString('base64url'))"
node -e "const c=require('node:crypto'); console.log(c.createHash('sha256').update(process.argv[1]).digest('hex'))" "<raw-admin-token>"
```

Use a distinct token for each role. Store raw tokens in an approved password manager; only the SHA-256 digest goes in the environment. Current roles are owner, privacy and ops. This is role-scoped bearer authentication, not per-person SSO; it does not yet provide individual administrator identity.

**Rotation impact**
- Rotating `DATA_ENCRYPTION_KEY_HEX` without versioned re-encryption makes existing ciphertext unreadable.
- Rotating `DELETE_TOKEN_HMAC_SECRET` invalidates deletion credentials.
- Rotating `PARTICIPANT_TOKEN_HMAC_SECRET` invalidates participant access and draft recovery credentials and resets rate-limit digests.
- Rotating admin tokens does not alter participant records.

## 2. Authorization matrix

| Capability | Owner | Privacy | Ops | Participant |
|---|---:|---:|---:|---:|
| Aggregate operational counts | Yes | No | Yes | No |
| List/read support tickets | Yes | Yes | No | No |
| Change support ticket status | Yes | Yes | No | No |
| Access/export own record | No | No | No | Access token |
| Correct own record | No | No | No | Access token |
| Withdraw/delete own record | No | No | No | Access/deletion token |
| Global raw participant-record retrieval | No admin endpoint | No | No | No |

Admin workspace: `/admin.html`. Private participant support: `/support.html`. Admin bearer tokens remain in page memory only, not localStorage/sessionStorage or URLs. APIs are same-origin, role-gated, rate-limited and audited.

## 3. Rate limiting and monitoring

- Assessment, deletion, draft, participant-rights, support and admin routes have bounded route-specific limits.
- Client identity comes from the hosting adapter's `req.ip`; arbitrary caller-supplied `X-Forwarded-For` is not trusted.
- Missing trusted IP or unavailable rate-limit storage fails closed in Production.
- Identity keys are HMACed before storage; raw IPs are not stored by this application.
- Rate-limit buckets expire and are removed by the protected cleanup endpoint.
- Audit records contain event type, actor type/role, target category, outcome and timestamp only. Never add participant IDs, IP addresses, tokens, birth details, raw answers, contact details or request bodies.
- Runtime logs must contain only safe event names, status classes and aggregate counts. Do not log payloads or raw exception messages.

The health endpoint is a readiness indicator, not a full database integrity check. Admin summary reports aggregate counts only.

## 4. Backup policy and isolated restore drill

### Production backup configuration — owner action required

1. Open the exact Neon project and branch `main`.
2. Verify the active plan's PITR availability, retention window, restore-point granularity and limitations.
3. Record the approved backup policy, actual RPO and RTO. Do not invent values; they depend on the active Neon plan and owner requirements.
4. Confirm who may create restore branches and access encrypted backup artifacts.
5. Record the policy version and responsible operator in a private operations register.

No backup guarantee is claimed by this repository until the actual Neon plan/configuration is checked.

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
- Suspected exposure of participant data, encryption keys, participant credentials or admin tokens.
- Unauthorized admin or support-ticket access.
- Unexpected deletion/retention behavior or inability to decrypt records.
- Abuse causing sustained service degradation or database risk.

### Response
1. **Contain:** disable affected admin token hashes and pause affected endpoints/cron through approved hosting controls.
2. **Assess:** determine affected components, time window and data categories. Do not export full participant rows to investigate.
3. **Protect participants:** use the private support channel and the approved notification decision process. Do not post personal details in public repository issues.
4. **Rotate:** rotate affected credentials. Encryption-key rotation requires a versioned re-encryption plan.
5. **Recover:** restore to an isolated target first; obtain owner approval before any Production recovery.
6. **Review:** document timeline, cause, scope, decisions, notifications, remediation, regression coverage and owner sign-off.

Evidence must exclude raw IPs, credentials, birth data, raw answers, support message contents and decrypted payloads.

## 6. Support operations

Support messages and optional reply email are encrypted at rest for up to 30 days. The application does not send email notifications. A designated privacy/owner operator must monitor the authenticated workspace and arrange replies through an approved private channel. A support reference is not identity proof and must not be used alone to access participant records.

Before public beta, assign an operator, define response expectations, test private reply handling and ensure the inbox is monitored. If no operator is assigned, keep public recruitment disabled.

## 7. Migration and release gates

- Migration `db/migrations/0002_participant_operations.sql` adds participant access hashes, encrypted drafts, encrypted correction versions, encrypted support tickets, HMACed rate-limit buckets and metadata-only audit events.
- Migration is committed but **not applied** to Neon Production.
- New API endpoints require this migration and the listed secrets before production readiness.
- Vercel deployment and environment changes remain postponed until product finalization, comprehensive testing, operational review and explicit owner approval.
