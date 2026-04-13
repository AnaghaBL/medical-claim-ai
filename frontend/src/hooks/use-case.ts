"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api-client";

export function useCase(caseId: string) {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!caseId) return;

    setIsLoading(true);
    apiClient
      .getCase(caseId)
      .then((result) => {
        setData(result);
        setError(null);
      })
      .catch((err) => {
        setError(err);
        setData(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [caseId]);

  return { data, isLoading, error };
}
