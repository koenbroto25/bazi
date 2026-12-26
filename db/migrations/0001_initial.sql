CREATE TABLE IF NOT EXISTS beta_submissions (
  participant_id UUID PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  consent_version TEXT NOT NULL,
  instrument_version TEXT NOT NULL,
  chart_status TEXT NOT NULL CHECK (chart_status IN ('not_requested', 'calculated', 'failed')),
  crypto_version TEXT NOT NULL DEFAULT 'AES-256-GCM-v1',
  payload_ciphertext TEXT NOT NULL,
  payload_iv TEXT NOT NULL,
  payload_auth_tag TEXT NOT NULL,
  deletion_token_hash TEXT NOT NULL UNIQUE
);

CREATE INDEX IF NOT EXISTS beta_submissions_expires_at_idx
  ON beta_submissions (expires_at);

CREATE INDEX IF NOT EXISTS beta_submissions_created_at_idx
  ON beta_submissions (created_at DESC);

COMMENT ON TABLE beta_submissions IS
  'Encrypted beta-test submissions only. Not the formal research dataset. Rows expire after the declared beta retention window.';
