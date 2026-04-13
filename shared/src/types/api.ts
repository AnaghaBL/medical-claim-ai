// ═══════════════════════════════════════════════════════
// @mcai/shared — API Request/Response Contracts
// ═══════════════════════════════════════════════════════

import type { ClaimPackage, TimelineMetadata } from "./case.js";
import type { AnalysisResult, RiskAssessment, TimelineValidation } from "./analysis.js";

// ─── POST /analyze-case ──────────────────────────────
export interface AnalyzeCaseRequest {
  imageFile: string; // file path or base64
  radiologyReport: string;
  claimPackage: ClaimPackage;
  timeline: TimelineMetadata;
}

export interface AnalyzeCaseResponse {
  success: boolean;
  caseId: string;
  result: AnalysisResult;
}

// ─── POST /validate-timeline ─────────────────────────
export interface ValidateTimelineRequest {
  timeline: TimelineMetadata;
  claimPackage: ClaimPackage;
}

export interface ValidateTimelineResponse {
  success: boolean;
  validation: TimelineValidation;
}

// ─── POST /risk-score ────────────────────────────────
export interface RiskScoreRequest {
  caseId: string;
}

export interface RiskScoreResponse {
  success: boolean;
  risk: RiskAssessment;
}

// ─── AI Service Contracts ────────────────────────────
export interface AIImageAnalysisResponse {
  imageFindings: string[];
  confidence: number;
  heatmap: string; // base64
}

export interface AIReportAnalysisResponse {
  diagnoses: string[];
  procedures: string[];
  keyPhrases: string[];
  sentiment: "normal" | "abnormal" | "critical";
  summary: string;
}

// ─── Generic API Envelope ────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}
