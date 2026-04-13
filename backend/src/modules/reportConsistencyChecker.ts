// ═══════════════════════════════════════════════════════
// Module — Report Consistency Checker
// ═══════════════════════════════════════════════════════
//
// Validates internal consistency of a radiology report:
// - Are diagnoses supported by key phrases?
// - Are there contradictions in the report text?
//

import type { ReportFindings } from "@mcai/shared";

export interface ConsistencyResult {
  isConsistent: boolean;
  score: number; // 0–1
  issues: string[];
}

export const reportConsistencyChecker = {
  check(report: ReportFindings): ConsistencyResult {
    const issues: string[] = [];
    let score = 1.0;

    // Check: diagnoses should have supporting key phrases
    if (report.extractedDiagnoses.length > 0 && report.keyPhrases.length === 0) {
      issues.push("Diagnoses present but no supporting key phrases found");
      score -= 0.3;
    }

    // Check: critical sentiment should have diagnoses
    if (report.sentiment === "critical" && report.extractedDiagnoses.length === 0) {
      issues.push("Report marked critical but no diagnoses extracted");
      score -= 0.4;
    }

    // Check: normal sentiment with abnormal findings
    if (report.sentiment === "normal" && report.extractedDiagnoses.length > 2) {
      issues.push("Report marked normal but multiple diagnoses found");
      score -= 0.3;
    }

    return {
      isConsistent: issues.length === 0,
      score: Math.max(0, score),
      issues,
    };
  },
};
