// ═══════════════════════════════════════════════════════
// Route — POST /analyze-case
// ═══════════════════════════════════════════════════════

import { FastifyInstance } from "fastify";
import { prisma } from "../services/database.js";
import { aiClient } from "../services/ai-client.js";
import { storageService } from "../services/storage.js";
import { imageReportCorrelator } from "../modules/imageReportCorrelator.js";
import { reportConsistencyChecker } from "../modules/reportConsistencyChecker.js";
import { timelineValidator } from "../modules/timelineValidator.js";
import { claimValidator } from "../modules/claimValidator.js";
import { riskScorer } from "../modules/riskScorer.js";
import { sendSuccess, sendError } from "../utils/response.js";
import { logger } from "../utils/logger.js";
import type { AnalyzeCaseResponse } from "@mcai/shared";

export async function analyzeRoutes(app: FastifyInstance) {
  app.post("/analyze-case", async (request, reply) => {
    try {
      // 1. Parse multipart form data
      const data = await request.file();
      if (!data) {
        return sendError(reply, 400, "MISSING_FILE", "Medical image file is required");
      }

      const fields = data.fields as Record<string, any>;
      const radiologyReport = fields.radiologyReport?.value ?? "";
      const claimPackage = JSON.parse(fields.claimPackage?.value ?? "{}");
      const timeline = JSON.parse(fields.timeline?.value ?? "{}");

      // 2. Store the uploaded image
      const imageFilePath = await storageService.saveFile(data);

      // 3. Create case record in DB
      const caseRecord = await prisma.case.create({
        data: {
          patientId: claimPackage.claimId ?? "unknown",
          claimNumber: claimPackage.claimId ?? `CLM-${Date.now()}`,
          imageFilePath,
          radiologyReport,
          claimPackage,
          admissionDate: new Date(timeline.admissionDate),
          procedureDate: new Date(timeline.procedureDate),
          scanDate: new Date(timeline.scanDate),
          dischargeDate: timeline.dischargeDate ? new Date(timeline.dischargeDate) : null,
          claimSubmissionDate: new Date(timeline.claimSubmissionDate),
          status: "ANALYZING",
        },
      });

      logger.info({ caseId: caseRecord.id }, "Case created, starting analysis");

      // 4. Call AI service for image & report analysis
      const [imageAnalysis, reportAnalysis] = await Promise.all([
        aiClient.analyzeImage(imageFilePath),
        aiClient.analyzeReport(radiologyReport),
      ]);

      // 5. Run reasoning modules
      const imageFindings = {
        findings: imageAnalysis.imageFindings,
        confidence: imageAnalysis.confidence,
        heatmapBase64: imageAnalysis.heatmap,
        modality: "xray" as const,
        bodyRegion: "chest",
      };

      const reportFindings = {
        extractedDiagnoses: reportAnalysis.diagnoses,
        extractedProcedures: reportAnalysis.procedures,
        keyPhrases: reportAnalysis.keyPhrases,
        sentiment: reportAnalysis.sentiment,
        summary: reportAnalysis.summary,
      };

      const reportConsistency = reportConsistencyChecker.check(reportFindings);
      const correlation = imageReportCorrelator.correlate(imageFindings, reportFindings);
      const timelineResult = timelineValidator.validate(timeline);
      const claimValidation = claimValidator.validate(claimPackage, imageFindings, reportFindings);
      const riskAssessment = riskScorer.score({
        correlation,
        timelineValidation: timelineResult,
        claimValidation,
        reportConsistency,
      });

      // 6. Generate adjudication summary
      const adjudication = {
        recommendation: riskAssessment.riskLevel === "low" ? "approve" as const
          : riskAssessment.riskLevel === "critical" ? "deny" as const
          : "review" as const,
        confidence: riskAssessment.overallScore / 100,
        reasoning: riskAssessment.factors.map((f) => f.description),
        flags: correlation.discrepancies,
      };

      // 7. Persist analysis result
      await prisma.analysisResult.create({
        data: {
          caseId: caseRecord.id,
          imageFindings,
          reportFindings,
          correlation,
          timelineValidation: timelineResult,
          riskAssessment,
          adjudication,
          riskScore: riskAssessment.overallScore,
          riskLevel: riskAssessment.riskLevel.toUpperCase() as any,
          recommendation: adjudication.recommendation.toUpperCase() as any,
        },
      });

      // 8. Update case status
      await prisma.case.update({
        where: { id: caseRecord.id },
        data: { status: "REVIEW" },
      });

      const result = {
        caseId: caseRecord.id,
        imageFindings,
        reportFindings,
        correlation,
        timelineValidation: timelineResult,
        riskAssessment,
        adjudication,
        analyzedAt: new Date().toISOString(),
      };

      return sendSuccess(reply, { success: true, caseId: caseRecord.id, result });
    } catch (err) {
      logger.error(err, "analyze-case failed");
      return sendError(reply, 500, "ANALYSIS_FAILED", "Failed to analyze case");
    }
  });

  // GET case by ID (for dashboard)
  app.get("/cases/:caseId", async (request, reply) => {
    const { caseId } = request.params as { caseId: string };

    const caseRecord = await prisma.case.findUnique({
      where: { id: caseId },
      include: { analysisResult: true },
    });

    if (!caseRecord) {
      return sendError(reply, 404, "NOT_FOUND", "Case not found");
    }

    return sendSuccess(reply, caseRecord);
  });

  // GET all cases (for listing)
  app.get("/cases", async (request, reply) => {
    const cases = await prisma.case.findMany({
      orderBy: { createdAt: "desc" },
      include: { analysisResult: true },
      take: 50,
    });

    return sendSuccess(reply, cases);
  });
}
