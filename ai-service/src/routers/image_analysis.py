"""
═══════════════════════════════════════════════════════
Router — POST /analyze-image
═══════════════════════════════════════════════════════

Accepts a medical image (base64 or file upload) and returns:
- Detected findings (e.g., opacity, fracture, effusion)
- Confidence score
- Grad-CAM heatmap as base64

Currently returns placeholder data.
Replace with real MONAI inference when model is ready.
"""

from fastapi import APIRouter

from src.models.schemas import ImageAnalysisRequest, ImageAnalysisResponse
from src.services.image_processor import process_image
from src.services.heatmap_generator import generate_placeholder_heatmap
from src.utils.logging import get_logger

logger = get_logger(__name__)

router = APIRouter()


@router.post("/analyze-image", response_model=ImageAnalysisResponse)
async def analyze_image(request: ImageAnalysisRequest):
    """Analyze a medical image and return findings with heatmap."""
    logger.info("Received image analysis request")

    # Process image (placeholder — returns mock findings)
    findings, confidence = process_image(request.image)

    # Generate heatmap overlay (placeholder)
    heatmap = generate_placeholder_heatmap()

    return ImageAnalysisResponse(
        imageFindings=findings,
        confidence=confidence,
        heatmap=heatmap,
    )
