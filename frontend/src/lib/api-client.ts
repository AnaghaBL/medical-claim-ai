// ═══════════════════════════════════════════════════════
// Frontend — API Client
// ═══════════════════════════════════════════════════════

import axios from "axios";
import type { AnalyzeCaseResponse, ClaimPackage, TimelineMetadata } from "@mcai/shared";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  timeout: 60_000, // 60s for AI analysis
});

interface UploadFormData {
  imageFile: File | null;
  radiologyReport: string;
  claimPackage: ClaimPackage;
  timeline: TimelineMetadata;
}

export const apiClient = {
  async analyzeCase(data: UploadFormData): Promise<AnalyzeCaseResponse> {
    const formData = new FormData();

    if (data.imageFile) {
      formData.append("file", data.imageFile);
    }
    formData.append("radiologyReport", data.radiologyReport);
    formData.append("claimPackage", JSON.stringify(data.claimPackage));
    formData.append("timeline", JSON.stringify(data.timeline));

    const response = await api.post<{ data: AnalyzeCaseResponse }>(
      "/analyze-case",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    return response.data.data;
  },

  async getCase(caseId: string) {
    const response = await api.get(`/cases/${caseId}`);
    return response.data.data;
  },

  async getCases() {
    const response = await api.get("/cases");
    return response.data.data;
  },

  async validateTimeline(timeline: TimelineMetadata, claimPackage: ClaimPackage) {
    const response = await api.post("/validate-timeline", { timeline, claimPackage });
    return response.data.data;
  },

  async getRiskScore(caseId: string) {
    const response = await api.post("/risk-score", { caseId });
    return response.data.data;
  },
};
