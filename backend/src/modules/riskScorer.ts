// ═══════════════════════════════════════════════════════
// Module — Risk Scorer
// ═══════════════════════════════════════════════════════
//
// Aggregates signals from all reasoning modules into
// a composite risk score (0–100).
//

import type { RiskAssessment, RiskFactor, CorrelationResult, TimelineValidation } from "@mcai/shared";
import type { ClaimValidationResult } from "./claimValidator.js";
import type { ConsistencyResult } from "./reportConsistencyChecker.js";
import { RISK_THRESHOLDS } from "@mcai/shared";

export interface RiskScorerInput {
  correlation: CorrelationResult;
  timelineValidation: TimelineValidation;
  claimValidation: ClaimValidationResult;
  reportConsistency: ConsistencyResult;
}

export const riskScorer = {
  score(input: RiskScorerInput): RiskAssessment {
    const factors: RiskFactor[] = [];

    // Factor 1: Image-Report Correlation (weight: 30%)
    const correlationRisk = (1 - input.correlation.imageReportAlignment) * 100;
    factors.push({
      name: "Image-Report Correlation",
      score: correlationRisk,
      weight: 0.3,
      description:
        correlationRisk > 50
          ? "Significant discrepancy between image and report findings"
          : "Image and report findings are reasonably aligned",
    });

    // Factor 2: Timeline Validity (weight: 25%)
    const timelineRisk = (1 - input.timelineValidation.chronologyScore) * 100;
    factors.push({
      name: "Timeline Validity",
      score: timelineRisk,
      weight: 0.25,
      description: input.timelineValidation.isValid
        ? "Timeline is chronologically consistent"
        : `Timeline has ${input.timelineValidation.flags.length} issue(s)`,
    });

    // Factor 3: Claim Validation (weight: 25%)
    const claimRisk = (1 - input.claimValidation.score) * 100;
    factors.push({
      name: "Claim Validation",
      score: claimRisk,
      weight: 0.25,
      description: input.claimValidation.isValid
        ? "Claim is consistent with medical evidence"
        : `Claim has ${input.claimValidation.issues.length} validation issue(s)`,
    });

    // Factor 4: Report Consistency (weight: 20%)
    const reportRisk = (1 - input.reportConsistency.score) * 100;
    factors.push({
      name: "Report Consistency",
      score: reportRisk,
      weight: 0.2,
      description: input.reportConsistency.isConsistent
        ? "Report is internally consistent"
        : `Report has ${input.reportConsistency.issues.length} consistency issue(s)`,
    });

    // Weighted composite score
    const overallScore = Math.round(
      factors.reduce((sum, f) => sum + f.score * f.weight, 0)
    );

    const riskLevel =
      overallScore >= RISK_THRESHOLDS.CRITICAL ? "critical"
      : overallScore >= RISK_THRESHOLDS.HIGH ? "high"
      : overallScore >= RISK_THRESHOLDS.MEDIUM ? "medium"
      : "low";

    return {
      overallScore,
      riskLevel,
      factors,
    };
  },
};
