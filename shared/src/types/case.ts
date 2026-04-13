// ═══════════════════════════════════════════════════════
// @mcai/shared — Case Domain Types
// ═══════════════════════════════════════════════════════

export type CaseStatus =
  | "pending"
  | "analyzing"
  | "review"
  | "approved"
  | "denied"
  | "flagged";

export interface CaseData {
  id: string;
  status: CaseStatus;
  patientId: string;
  claimNumber: string;

  // Uploaded artifacts
  imageFilePath: string;
  radiologyReport: string;
  claimPackage: ClaimPackage;
  timeline: TimelineMetadata;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

export interface ClaimPackage {
  claimId: string;
  claimType: ClaimType;
  diagnosisCode: string; // ICD-10
  procedureCode: string; // CPT
  claimedAmount: number;
  providerName: string;
  providerNPI: string;
  description: string;
}

export type ClaimType =
  | "diagnostic_imaging"
  | "surgical"
  | "therapeutic"
  | "emergency"
  | "follow_up";

export interface TimelineMetadata {
  admissionDate: string; // ISO 8601
  procedureDate: string;
  scanDate: string;
  dischargeDate?: string;
  claimSubmissionDate: string;
}
