// ═══════════════════════════════════════════════════════
// Service — AI Service HTTP Client
// ═══════════════════════════════════════════════════════
//
// Wraps HTTP calls to the Python FastAPI AI microservice.
//

import { env } from "../config/env.js";
import { logger } from "../utils/logger.js";
import type { AIImageAnalysisResponse, AIReportAnalysisResponse } from "@mcai/shared";
import { AI_SERVICE_ROUTES } from "@mcai/shared";
import { readFileSync } from "node:fs";

export const aiClient = {
  async analyzeImage(imageFilePath: string): Promise<AIImageAnalysisResponse> {
    try {
      const imageBuffer = readFileSync(imageFilePath);
      const base64Image = imageBuffer.toString("base64");

      const response = await fetch(
        `${env.AI_SERVICE_URL}${AI_SERVICE_ROUTES.ANALYZE_IMAGE}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: base64Image }),
        }
      );

      if (!response.ok) {
        throw new Error(`AI service returned ${response.status}`);
      }

      return response.json() as Promise<AIImageAnalysisResponse>;
    } catch (err) {
      logger.error(err, "AI image analysis failed");
      // Return placeholder on failure — ensures demo resilience
      return {
        imageFindings: ["unable to analyze"],
        confidence: 0,
        heatmap: "",
      };
    }
  },

  async analyzeReport(reportText: string): Promise<AIReportAnalysisResponse> {
    try {
      const response = await fetch(
        `${env.AI_SERVICE_URL}${AI_SERVICE_ROUTES.ANALYZE_REPORT}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ report: reportText }),
        }
      );

      if (!response.ok) {
        throw new Error(`AI service returned ${response.status}`);
      }

      return response.json() as Promise<AIReportAnalysisResponse>;
    } catch (err) {
      logger.error(err, "AI report analysis failed");
      return {
        diagnoses: [],
        procedures: [],
        keyPhrases: [],
        sentiment: "normal",
        summary: "Unable to analyze report",
      };
    }
  },
};
