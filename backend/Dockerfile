# ── Build Stage ────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Copy workspace root files
COPY package.json turbo.json tsconfig.base.json ./
COPY shared/ ./shared/
COPY backend/ ./backend/

RUN npm install --workspace=@mcai/shared --workspace=@mcai/backend
RUN npx turbo run build --filter=@mcai/backend

# ── Production Stage ──────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

RUN addgroup --system --gid 1001 mcai && \
    adduser --system --uid 1001 mcai

COPY --from=builder /app/backend/dist ./dist
COPY --from=builder /app/backend/package.json ./
COPY --from=builder /app/backend/node_modules ./node_modules
COPY --from=builder /app/shared/dist ./node_modules/@mcai/shared/dist
COPY --from=builder /app/backend/prisma ./prisma

RUN mkdir -p /app/uploads && chown mcai:mcai /app/uploads

USER mcai

EXPOSE 4000

CMD ["node", "dist/index.js"]
