"""
═══════════════════════════════════════════════════════
Service — Image Processor
═══════════════════════════════════════════════════════

Processes medical images through MONAI transforms.
Currently returns placeholder findings.

Future: Apply MONAI transforms pipeline:
    from monai.transforms import (
        Compose, LoadImage, EnsureChannelFirst,
        ScaleIntensity, Resize, ToTensor
    )
"""

import random
from src.utils.logging import get_logger

logger = get_logger(__name__)

# Realistic medical findings pool
FINDING_POOL = [
    "opacity",
    "consolidation",
    "pleural effusion",
    "cardiomegaly",
    "pneumothorax",
    "nodule",
    "atelectasis",
    "infiltrate",
    "fracture",
    "mass",
    "edema",
    "fibrosis",
]


def process_image(image_base64: str) -> tuple[list[str], float]:
    """
    Process a medical image and return findings with confidence.

    Args:
        image_base64: Base64-encoded image

    Returns:
        Tuple of (findings list, confidence score)
    """
    logger.info(f"Processing image ({len(image_base64)} chars)")

    # Placeholder: Return realistic-looking mock findings
    # In production, this would:
    # 1. Decode base64 → PIL Image
    # 2. Apply MONAI transforms
    # 3. Run through trained model
    # 4. Extract top-k predictions

    num_findings = random.randint(1, 4)
    findings = random.sample(FINDING_POOL, num_findings)
    confidence = round(random.uniform(0.65, 0.95), 2)

    logger.info(f"Detected {len(findings)} findings with {confidence} confidence")
    return findings, confidence
