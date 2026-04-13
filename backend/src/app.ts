// ═══════════════════════════════════════════════════════
// Backend — Fastify App Factory
// ═══════════════════════════════════════════════════════
//
// Structured so auth plugins can be registered here later
// without touching route definitions.
//

import Fastify from "fastify";
import cors from "@fastify/cors";
import multipart from "@fastify/multipart";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";

import { analyzeRoutes } from "./routes/analyze.js";
import { timelineRoutes } from "./routes/timeline.js";
import { riskRoutes } from "./routes/risk.js";
import { errorHandler } from "./plugins/error-handler.js";
import { logger } from "./utils/logger.js";

export async function buildApp() {
  const app = Fastify({
    logger: false, // We use our own pino instance
  });

  // ─── Plugins ─────────────────────────────────────
  await app.register(cors, {
    origin: true, // Allow all origins in dev; lock down in prod
    credentials: true,
  });

  await app.register(multipart, {
    limits: {
      fileSize: 50 * 1024 * 1024, // 50 MB
    },
  });

  await app.register(swagger, {
    openapi: {
      info: {
        title: "Medical Claim AI — Backend API",
        description: "REST API for medical claim adjudication",
        version: "1.0.0",
      },
      servers: [{ url: "http://localhost:4000" }],
    },
  });

  await app.register(swaggerUi, {
    routePrefix: "/docs",
  });

  // ─── Error Handler ───────────────────────────────
  app.setErrorHandler(errorHandler);

  // ─── Health Check ────────────────────────────────
  app.get("/health", async () => ({
    status: "ok",
    service: "backend",
    timestamp: new Date().toISOString(),
  }));

  // ─── Routes ──────────────────────────────────────
  // Auth middleware hook can be added here in the future:
  // app.addHook('onRequest', authMiddleware);

  await app.register(analyzeRoutes, { prefix: "/" });
  await app.register(timelineRoutes, { prefix: "/" });
  await app.register(riskRoutes, { prefix: "/" });

  return app;
}
