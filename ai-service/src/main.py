"""
═══════════════════════════════════════════════════════
AI Service — FastAPI Entrypoint
═══════════════════════════════════════════════════════
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.config import settings
from src.routers import image_analysis, report_analysis
from src.utils.logging import get_logger

logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan — load/unload models."""
    logger.info("🚀 AI Service starting up...")
    # Future: Load PyTorch/MONAI models here
    # from src.models.inference import load_models
    # load_models()
    logger.info("✅ AI Service ready")
    yield
    logger.info("🛑 AI Service shutting down...")


app = FastAPI(
    title="Medical Claim AI — AI Service",
    description="AI microservice for medical image and report analysis",
    version="1.0.0",
    lifespan=lifespan,
)

# ─── CORS ─────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Lock down in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Routers ──────────────────────────────────────────
app.include_router(image_analysis.router, tags=["Image Analysis"])
app.include_router(report_analysis.router, tags=["Report Analysis"])


# ─── Health Check ─────────────────────────────────────
@app.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "ai-service",
        "gpu_available": False,  # Update when GPU support is added
    }
