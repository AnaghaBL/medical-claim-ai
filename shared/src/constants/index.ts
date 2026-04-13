// ═══════════════════════════════════════════════════════
// @mcai/shared — Constants & Enums
// ═══════════════════════════════════════════════════════

export const RISK_THRESHOLDS = {
  LOW: 25,
  MEDIUM: 50,
  HIGH: 75,
  CRITICAL: 90,
} as const;

export const SUPPORTED_IMAGE_FORMATS = [
  "image/png",
  "image/jpeg",
  "image/dicom",
  "application/dicom",
] as const;

export const MAX_IMAGE_SIZE_MB = 50;

export const CLAIM_TYPES = [
  "diagnostic_imaging",
  "surgical",
  "therapeutic",
  "emergency",
  "follow_up",
] as const;

export const API_ROUTES = {
  ANALYZE_CASE: "/analyze-case",
  VALIDATE_TIMELINE: "/validate-timeline",
  RISK_SCORE: "/risk-score",
} as const;

export const AI_SERVICE_ROUTES = {
  ANALYZE_IMAGE: "/analyze-image",
  ANALYZE_REPORT: "/analyze-report",
} as const;
