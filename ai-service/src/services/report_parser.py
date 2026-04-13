"""
═══════════════════════════════════════════════════════
Service — Report Parser
═══════════════════════════════════════════════════════

Extracts structured information from radiology report text.
Currently uses keyword matching as a placeholder.

Future: Replace with biomedical NLP model (BioBERT, ClinicalBERT)
"""

import re
from src.utils.logging import get_logger

logger = get_logger(__name__)

# Known medical terms for keyword extraction
DIAGNOSIS_KEYWORDS = [
    "pneumonia", "fracture", "cardiomegaly", "effusion",
    "pneumothorax", "atelectasis", "consolidation", "edema",
    "fibrosis", "nodule", "mass", "tumor", "opacity",
]

PROCEDURE_KEYWORDS = [
    "ct scan", "x-ray", "xray", "mri", "ultrasound",
    "biopsy", "drainage", "intubation", "chest radiograph",
]


def parse_report(report_text: str) -> dict:
    """
    Parse a radiology report and extract structured data.

    Args:
        report_text: Raw radiology report text

    Returns:
        Dictionary with diagnoses, procedures, key phrases, sentiment, summary
    """
    logger.info(f"Parsing report ({len(report_text)} chars)")
    text_lower = report_text.lower()

    # Extract diagnoses via keyword matching
    diagnoses = [kw for kw in DIAGNOSIS_KEYWORDS if kw in text_lower]

    # Extract procedures
    procedures = [kw for kw in PROCEDURE_KEYWORDS if kw in text_lower]

    # Extract key phrases (simple sentence extraction)
    sentences = re.split(r'[.!?]', report_text)
    key_phrases = [
        s.strip() for s in sentences
        if any(kw in s.lower() for kw in DIAGNOSIS_KEYWORDS)
        and len(s.strip()) > 10
    ][:5]

    # Determine sentiment
    critical_terms = ["urgent", "critical", "emergent", "severe", "acute"]
    abnormal_terms = ["abnormal", "suspicious", "concerning", "finding"]

    if any(term in text_lower for term in critical_terms):
        sentiment = "critical"
    elif any(term in text_lower for term in abnormal_terms) or len(diagnoses) > 0:
        sentiment = "abnormal"
    else:
        sentiment = "normal"

    # Generate summary
    if diagnoses:
        summary = f"Report indicates {', '.join(diagnoses)}. {len(key_phrases)} key findings identified."
    else:
        summary = "No significant findings detected in the report."

    return {
        "diagnoses": diagnoses,
        "procedures": procedures,
        "keyPhrases": key_phrases,
        "sentiment": sentiment,
        "summary": summary,
    }
