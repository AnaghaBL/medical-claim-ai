// ═══════════════════════════════════════════════════════
// @mcai/shared — Analysis Result Types
// ═══════════════════════════════════════════════════════

export interface ImageFindings {
  findings: string[];
  confidence: number;
  heatmapBase64: string | null;
  modality: ImageModality;
  bodyRegion: string;
}

export type ImageModality = "xray" | "ct" | "ultrasound" | "mri";

export interface ReportFindings {
  extractedDiagnoses: string[];
  extractedProcedures: string[];
  keyPhrases: string[];
  sentiment: "normal" | "abnormal" | "critical";
  summary: string;
}

export interface CorrelationResult {
  imageReportAlignment: number; // 0–1 score
  matchedFindings: string[];
  discrepancies: string[];
  confidence: number;
}

export interface AnalysisResult {
  caseId: string;
  imageFindings: ImageFindings;
  reportFindings: ReportFindings;
  correlation: CorrelationResult;
  timelineValidation: TimelineValidation;
  riskAssessment: RiskAssessment;
  adjudication: AdjudicationSummary;
  analyzedAt: string;
}

export interface TimelineValidation {
  isValid: boolean;
  flags: TimelineFlag[];
  chronologyScore: number; // 0–1
}

export interface TimelineFlag {
  type: "warning" | "error";
  field: string;
  message: string;
}

export interface RiskAssessment {
  overallScore: number; // 0–100
  riskLevel: "low" | "medium" | "high" | "critical";
  factors: RiskFactor[];
}

export interface RiskFactor {
  name: string;
  score: number;
  weight: number;
  description: string;
}

export interface AdjudicationSummary {
  recommendation: "approve" | "deny" | "review";
  confidence: number;
  reasoning: string[];
  flags: string[];
}
