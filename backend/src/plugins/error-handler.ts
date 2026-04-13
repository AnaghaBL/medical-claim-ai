// ═══════════════════════════════════════════════════════
// Plugin — Global Error Handler
// ═══════════════════════════════════════════════════════

import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { logger } from "../utils/logger.js";

export function errorHandler(
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) {
  logger.error(
    { err: error, url: request.url, method: request.method },
    "Request error"
  );

  const statusCode = error.statusCode ?? 500;

  reply.status(statusCode).send({
    success: false,
    error: {
      code: error.code ?? "INTERNAL_ERROR",
      message:
        statusCode >= 500
          ? "An internal server error occurred"
          : error.message,
    },
    timestamp: new Date().toISOString(),
  });
}
