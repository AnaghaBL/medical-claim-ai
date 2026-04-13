// ═══════════════════════════════════════════════════════
// Route — POST /risk-score
// ═══════════════════════════════════════════════════════

import { FastifyInstance } from "fastify";
import { prisma } from "../services/database.js";
import { sendSuccess, sendError } from "../utils/response.js";
import type { RiskScoreRequest, RiskScoreResponse } from "@mcai/shared";

export async function riskRoutes(app: FastifyInstance) {
  app.post("/risk-score", async (request, reply) => {
    const { caseId } = request.body as RiskScoreRequest;

    if (!caseId) {
      return sendError(reply, 400, "MISSING_CASE_ID", "Case ID is required");
    }

    const analysisResult = await prisma.analysisResult.findUnique({
      where: { caseId },
    });

    if (!analysisResult) {
      return sendError(reply, 404, "NOT_FOUND", "Analysis result not found for this case");
    }

    const response: RiskScoreResponse = {
      success: true,
      risk: analysisResult.riskAssessment as any,
    };

    return sendSuccess(reply, response);
  });
}
