// ═══════════════════════════════════════════════════════
// Backend — Server Entrypoint
// ═══════════════════════════════════════════════════════

import "dotenv/config";

import { buildApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";

async function main() {
  const app = await buildApp();

  try {
    await app.listen({ port: env.BACKEND_PORT, host: "0.0.0.0" });
    logger.info(`🚀 Backend server running on http://0.0.0.0:${env.BACKEND_PORT}`);
  } catch (err) {
    logger.error(err, "Failed to start server");
    process.exit(1);
  }
}

main();
