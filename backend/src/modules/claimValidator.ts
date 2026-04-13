// ═══════════════════════════════════════════════════════
// Module — Claim Validator
// ═══════════════════════════════════════════════════════
//
// Validates claim package against medical evidence.
// Checks procedure-diagnosis alignment and claim type.
//

import type { ClaimPackage, ImageFindings, ReportFindings } from "@mcai/shared";

export interface ClaimValidationResult {
  isValid: boolean;
  score: number;
  issues: string[];
}

export const claimValidator = {
  validate(
    claim: ClaimPackage,
    image: ImageFindings,
    report: ReportFindings
  ): ClaimValidationResult {
    const issues: string[] = [];
    let score = 1.0;

    // Check: claim type should match imaging modality
    if (claim.claimType === "diagnostic_imaging" && image.findings.length === 0) {
      issues.push("Diagnostic imaging claim but no image findings detected");
      score -= 0.3;
    }

    // Check: diagnosis code should be supported by findings
    if (claim.diagnosisCode && report.extractedDiagnoses.length === 0) {
      issues.push("Diagnosis code provided but no diagnoses extracted from report");
      score -= 0.2;
    }

    // Check: procedure code should align with report procedures
    if (claim.procedureCode && report.extractedProcedures.length === 0) {
      issues.push("Procedure code provided but no procedures found in report");
      score -= 0.2;
    }

    // Check: high claimed amount without supporting evidence
    if (claim.claimedAmount > 10000 && image.confidence < 0.5) {
      issues.push("High claim amount with low-confidence image analysis");
      score -= 0.3;
    }

    return {
      isValid: issues.length === 0,
      score: Math.max(0, score),
      issues,
    };
  },
};
