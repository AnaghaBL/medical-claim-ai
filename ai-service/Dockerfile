# ── Build Stage ────────────────────────────────────────
FROM python:3.11-slim AS builder

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

# ── Production Stage ──────────────────────────────────
FROM python:3.11-slim AS runner

WORKDIR /app

# Copy installed packages
COPY --from=builder /install /usr/local

# Copy application code
COPY src/ ./src/

RUN mkdir -p /app/model_cache && \
    addgroup --system --gid 1001 mcai && \
    adduser --system --uid 1001 --gid 1001 mcai && \
    chown -R mcai:mcai /app

USER mcai

EXPOSE 8000

CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]
