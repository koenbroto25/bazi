const ALLOWED_EVENTS = new Set([
  "assessment_failed", "delete_failed", "cleanup_failed", "draft_failed",
  "participant_rights_failed", "support_failed", "rate_limit_backend_failed",
  "rate_limit_blocked", "admin_denied"
]);

export function logSafeEvent(event, outcome = "error", statusCode = 500) {
  if (!ALLOWED_EVENTS.has(event)) return;
  const record = {
    service: "bazi-intelligence",
    event,
    outcome,
    statusCode,
    timestamp: new Date().toISOString()
  };
  // Never pass request objects, exception messages, identifiers, tokens or payloads here.
  console.info(JSON.stringify(record));
}
