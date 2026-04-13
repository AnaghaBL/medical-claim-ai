"""
═══════════════════════════════════════════════════════
Router — POST /analyze-report
═══════════════════════════════════════════════════════

Accepts radiology report text and returns:
- Extracted diagnoses
- Extracted procedures
- Key phrases
- Sentiment classification
- Summary

Currently returns placeholder NLP extraction.
Replace with real NLP model when ready.
"""

from fastapi import APIRouter

from src.models.schemas import ReportAnalysisRequest, ReportAnalysisResponse
from src.services.report_parser import parse_report
from src.utils.logging import get_logger

logger = get_logger(__name__)

router = APIRouter()


@router.post("/analyze-report", response_model=ReportAnalysisResponse)
async def analyze_report(request: ReportAnalysisRequest):
    """Analyze a radiology report and extract structured findings."""
    logger.info("Received report analysis request")

    result = parse_report(request.report)

    return ReportAnalysisResponse(**result)
