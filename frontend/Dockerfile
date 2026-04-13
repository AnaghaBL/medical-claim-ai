# ── Build Stage ────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json turbo.json tsconfig.base.json ./
COPY shared/ ./shared/
COPY frontend/ ./frontend/

RUN npm install --workspace=@mcai/shared --workspace=@mcai/frontend
RUN npx turbo run build --filter=@mcai/frontend

# ── Production Stage ──────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 mcai && \
    adduser --system --uid 1001 mcai

COPY --from=builder /app/frontend/.next/standalone ./
COPY --from=builder /app/frontend/.next/static ./.next/static
COPY --from=builder /app/frontend/public ./public

USER mcai

EXPOSE 3000

CMD ["node", "server.js"]
