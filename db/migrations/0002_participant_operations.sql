ALTER TABLE beta_submissions
  ADD COLUMN IF NOT EXISTS access_token_hash TEXT,
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE UNIQUE INDEX IF NOT EXISTS beta_submissions_access_token_hash_uidx
  ON beta_submissions (access_token_hash)
  WHERE access_token_hash IS NOT NULL;

CREATE TABLE IF NOT EXISTS beta_submission_versions (
  version_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  participant_id UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  consent_version TEXT NOT NULL,
  instrument_version TEXT NOT NULL,
  chart_status TEXT NOT NULL,
  crypto_version TEXT NOT NULL,
  payload_ciphertext TEXT NOT NULL,
  payload_iv TEXT NOT NULL,
  payload_auth_tag TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS beta_submission_versions_participant_idx
  ON beta_submission_versions (participant_id, created_at DESC);

CREATE TABLE IF NOT EXISTS beta_drafts (
  draft_id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  consent_version TEXT NOT NULL,
  crypto_version TEXT NOT NULL,
  payload_ciphertext TEXT NOT NULL,
  payload_iv TEXT NOT NULL,
  payload_auth_tag TEXT NOT NULL,
  resume_token_hash TEXT NOT NULL UNIQUE
);
CREATE INDEX IF NOT EXISTS beta_drafts_expires_at_idx ON beta_drafts (expires_at);

CREATE TABLE IF NOT EXISTS api_rate_limits (
  key_hash TEXT NOT NULL,
  route_key TEXT NOT NULL,
  window_started_at TIMESTAMPTZ NOT NULL,
  request_count INTEGER NOT NULL CHECK (request_count >= 0),
  expires_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (key_hash, route_key)
);
CREATE INDEX IF NOT EXISTS api_rate_limits_expires_at_idx ON api_rate_limits (expires_at);

CREATE TABLE IF NOT EXISTS support_tickets (
  ticket_id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('technical', 'privacy', 'access', 'correction', 'withdrawal')),
  status TEXT NOT NULL CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  crypto_version TEXT NOT NULL,
  payload_ciphertext TEXT NOT NULL,
  payload_iv TEXT NOT NULL,
  payload_auth_tag TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS support_tickets_status_created_idx ON support_tickets (status, created_at DESC);
CREATE INDEX IF NOT EXISTS support_tickets_expires_at_idx ON support_tickets (expires_at);

CREATE TABLE IF NOT EXISTS operational_audit_events (
  event_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  event_type TEXT NOT NULL,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('participant', 'admin', 'system')),
  actor_role TEXT CHECK (actor_role IN ('owner', 'privacy', 'ops')),
  target_type TEXT,
  outcome TEXT NOT NULL CHECK (outcome IN ('success', 'denied', 'failed'))
);
CREATE INDEX IF NOT EXISTS operational_audit_events_created_idx
  ON operational_audit_events (created_at DESC);

COMMENT ON TABLE beta_drafts IS
  'Encrypted, consented incomplete assessment drafts. Recovery tokens are HMAC digests only; 24-hour expiry.';
COMMENT ON TABLE support_tickets IS
  'Encrypted support requests with minimal metadata and bounded retention. Never store raw participant payloads in metadata.';
COMMENT ON TABLE operational_audit_events IS
  'Metadata-only operational audit trail. Never include participant identifiers, tokens, request bodies or birth details.';
