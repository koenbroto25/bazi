export const SUBMISSION_PAYLOAD_SCHEMA_VERSION = "BZI-BETA-SUBMISSION-V1";

export function buildSubmissionPayload({
  participantId,
  createdAt,
  expiresAt,
  instrumentVersion,
  answers,
  personality,
  birthChartConsent,
  birthData,
  charts,
  chartStatus,
  chartEngineStatus
}) {
  return {
    payloadSchemaVersion: SUBMISSION_PAYLOAD_SCHEMA_VERSION,
    participantId,
    createdAt: createdAt.toISOString(),
    expiresAt: expiresAt.toISOString(),
    instrumentVersion,
    answers,
    personality,
    birthChartConsent,
    birthData,
    charts,
    chartStatus,
    chartEngineStatus
  };
}
