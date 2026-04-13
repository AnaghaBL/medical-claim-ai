"use client";

import { useState } from "react";
import { apiClient } from "@/lib/api-client";
import type { AnalyzeCaseResponse, ClaimPackage, TimelineMetadata } from "@mcai/shared";

export function useAnalysis() {
  const [result, setResult] = useState<AnalyzeCaseResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const analyze = async (data: {
    imageFile: File | null;
    radiologyReport: string;
    claimPackage: ClaimPackage;
    timeline: TimelineMetadata;
  }) => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const res = await apiClient.analyzeCase(data);
      setResult(res);
      return res;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return { result, isAnalyzing, error, analyze };
}
