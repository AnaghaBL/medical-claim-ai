"""
═══════════════════════════════════════════════════════
Models — Pydantic Request/Response Schemas
═══════════════════════════════════════════════════════
"""

from pydantic import BaseModel, Field
from typing import Literal


# ─── Image Analysis ───────────────────────────────────

class ImageAnalysisRequest(BaseModel):
    image: str = Field(..., description="Base64-encoded medical image")


class ImageAnalysisResponse(BaseModel):
    imageFindings: list[str] = Field(..., description="Detected findings")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Model confidence")
    heatmap: str = Field(..., description="Base64-encoded Grad-CAM heatmap")


# ─── Report Analysis ─────────────────────────────────

class ReportAnalysisRequest(BaseModel):
    report: str = Field(..., description="Radiology report text")


class ReportAnalysisResponse(BaseModel):
    diagnoses: list[str] = Field(..., description="Extracted diagnoses")
    procedures: list[str] = Field(..., description="Extracted procedures")
    keyPhrases: list[str] = Field(..., description="Key medical phrases")
    sentiment: Literal["normal", "abnormal", "critical"] = Field(
        ..., description="Overall report sentiment"
    )
    summary: str = Field(..., description="Concise report summary")
