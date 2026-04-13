// ═══════════════════════════════════════════════════════
// Utility — Response Helpers
// ═══════════════════════════════════════════════════════

import { FastifyReply } from "fastify";

export function sendSuccess<T>(reply: FastifyReply, data: T) {
  return reply.status(200).send({
    success: true,
    data,
    timestamp: new Date().toISOString(),
  });
}

export function sendError(
  reply: FastifyReply,
  statusCode: number,
  code: string,
  message: string
) {
  return reply.status(statusCode).send({
    success: false,
    error: { code, message },
    timestamp: new Date().toISOString(),
  });
}
