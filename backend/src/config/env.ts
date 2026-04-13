// ═══════════════════════════════════════════════════════
// Backend — Environment Configuration
// ═══════════════════════════════════════════════════════

import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  AI_SERVICE_URL: z.string().url().default("http://localhost:8000"),
  BACKEND_PORT: z.coerce.number().default(4000),
  UPLOAD_DIR: z.string().default("./uploads"),
});

function loadEnv() {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error("❌ Invalid environment variables:");
    console.error(result.error.flatten().fieldErrors);
    process.exit(1);
  }

  return result.data;
}

export const env = loadEnv();
export type Env = z.infer<typeof envSchema>;
