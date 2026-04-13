// ═══════════════════════════════════════════════════════
// Service — File Storage
// ═══════════════════════════════════════════════════════
//
// Local disk storage with interface designed for easy
// swap to S3/GCS/Azure Blob later.
//

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { env } from "../config/env.js";
import { logger } from "../utils/logger.js";
import type { MultipartFile } from "@fastify/multipart";

export interface StorageService {
  saveFile(file: MultipartFile): Promise<string>;
  getFilePath(filename: string): string;
}

async function ensureUploadDir(): Promise<void> {
  await mkdir(env.UPLOAD_DIR, { recursive: true });
}

export const storageService: StorageService = {
  async saveFile(file: MultipartFile): Promise<string> {
    await ensureUploadDir();

    const ext = extname(file.filename) || ".bin";
    const uniqueName = `${randomUUID()}${ext}`;
    const filePath = join(env.UPLOAD_DIR, uniqueName);

    const buffer = await file.toBuffer();
    await writeFile(filePath, buffer);

    logger.info({ filePath, size: buffer.length }, "File saved to disk");
    return filePath;
  },

  getFilePath(filename: string): string {
    return join(env.UPLOAD_DIR, filename);
  },
};
