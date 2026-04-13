"""
═══════════════════════════════════════════════════════
Service — Heatmap Generator
═══════════════════════════════════════════════════════

Generates Grad-CAM style heatmap overlays for medical images.
Currently returns a placeholder base64 PNG.

Future: Use real Grad-CAM from MONAI model activations.
"""

import base64
import io
from PIL import Image
import numpy as np
from src.utils.logging import get_logger

logger = get_logger(__name__)


def generate_placeholder_heatmap(width: int = 224, height: int = 224) -> str:
    """
    Generate a placeholder heatmap as base64 PNG.

    Creates a synthetic gradient heatmap that looks like a Grad-CAM overlay.

    Returns:
        Base64-encoded PNG string
    """
    # Create a synthetic heatmap (gaussian-like hot spot)
    x = np.linspace(-2, 2, width)
    y = np.linspace(-2, 2, height)
    xx, yy = np.meshgrid(x, y)

    # Random center offset
    cx, cy = np.random.uniform(-0.5, 0.5, 2)
    heatmap = np.exp(-((xx - cx) ** 2 + (yy - cy) ** 2))

    # Normalize to 0–255
    heatmap = (heatmap * 255).astype(np.uint8)

    # Apply colormap (red channel dominant)
    rgb = np.zeros((height, width, 3), dtype=np.uint8)
    rgb[:, :, 0] = heatmap          # Red
    rgb[:, :, 1] = heatmap // 3     # Green (subdued)
    rgb[:, :, 2] = 0                # Blue

    # Convert to base64
    img = Image.fromarray(rgb, mode="RGB")
    buffer = io.BytesIO()
    img.save(buffer, format="PNG")
    buffer.seek(0)
    encoded = base64.b64encode(buffer.read()).decode("utf-8")

    logger.info(f"Generated heatmap ({width}x{height})")
    return encoded


def generate_gradcam_heatmap(model, image_tensor, target_layer):
    """
    Generate real Grad-CAM heatmap from model activations.

    Placeholder — implement when real model is integrated.

    Args:
        model: PyTorch model
        image_tensor: Preprocessed image tensor
        target_layer: Layer name for Grad-CAM

    Returns:
        Base64-encoded heatmap overlay
    """
    # Future: Use MONAI's GradCAM implementation
    # from monai.visualize import GradCAM
    # cam = GradCAM(nn_module=model, target_layers=target_layer)
    # result = cam(x=image_tensor)
    raise NotImplementedError("Real Grad-CAM not yet implemented")
