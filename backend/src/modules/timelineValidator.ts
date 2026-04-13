// ═══════════════════════════════════════════════════════
// Module — Timeline Validator
// ═══════════════════════════════════════════════════════
//
// Validates chronological consistency of case timeline:
// admission → procedure → scan → discharge → claim
//

import type { TimelineMetadata, TimelineValidation, TimelineFlag } from "@mcai/shared";

export const timelineValidator = {
  validate(timeline: TimelineMetadata): TimelineValidation {
    const flags: TimelineFlag[] = [];

    const admission = new Date(timeline.admissionDate);
    const procedure = new Date(timeline.procedureDate);
    const scan = new Date(timeline.scanDate);
    const discharge = timeline.dischargeDate ? new Date(timeline.dischargeDate) : null;
    const claimSubmission = new Date(timeline.claimSubmissionDate);

    // Rule: Procedure should not be before admission
    if (procedure < admission) {
      flags.push({
        type: "error",
        field: "procedureDate",
        message: "Procedure date is before admission date",
      });
    }

    // Rule: Scan should not be before admission
    if (scan < admission) {
      flags.push({
        type: "error",
        field: "scanDate",
        message: "Scan date is before admission date",
      });
    }

    // Rule: Discharge should be after admission
    if (discharge && discharge < admission) {
      flags.push({
        type: "error",
        field: "dischargeDate",
        message: "Discharge date is before admission date",
      });
    }

    // Rule: Claim should be after scan
    if (claimSubmission < scan) {
      flags.push({
        type: "warning",
        field: "claimSubmissionDate",
        message: "Claim submitted before scan date — unusual",
      });
    }

    // Rule: Excessive gap between procedure and claim (>180 days)
    const daysBetween = (claimSubmission.getTime() - procedure.getTime()) / (1000 * 60 * 60 * 24);
    if (daysBetween > 180) {
      flags.push({
        type: "warning",
        field: "claimSubmissionDate",
        message: `Claim submitted ${Math.round(daysBetween)} days after procedure`,
      });
    }

    const errorCount = flags.filter((f) => f.type === "error").length;
    const warningCount = flags.filter((f) => f.type === "warning").length;
    const chronologyScore = Math.max(0, 1 - errorCount * 0.3 - warningCount * 0.1);

    return {
      isValid: errorCount === 0,
      flags,
      chronologyScore,
    };
  },
};
