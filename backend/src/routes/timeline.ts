// ═══════════════════════════════════════════════════════
// Route — POST /validate-timeline
// ═══════════════════════════════════════════════════════

import { FastifyInstance } from "fastify";
import { timelineValidator } from "../modules/timelineValidator.js";
import { sendSuccess, sendError } from "../utils/response.js";
import type { ValidateTimelineRequest, ValidateTimelineResponse } from "@mcai/shared";

export async function timelineRoutes(app: FastifyInstance) {
  app.post("/validate-timeline", async (request, reply) => {
    const { timeline, claimPackage } = request.body as ValidateTimelineRequest;

    if (!timeline) {
      return sendError(reply, 400, "MISSING_TIMELINE", "Timeline metadata is required");
    }

    const validation = timelineValidator.validate(timeline);

    const response: ValidateTimelineResponse = {
      success: true,
      validation,
    };

    return sendSuccess(reply, response);
  });
}
