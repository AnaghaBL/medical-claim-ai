"""
═══════════════════════════════════════════════════════
Utility — Helpers
═══════════════════════════════════════════════════════
"""

import base64
from PIL import Image
import io


def decode_base64_image(base64_string: str) -> Image.Image:
    """Decode a base64 string to a PIL Image."""
    image_data = base64.b64decode(base64_string)
    return Image.open(io.BytesIO(image_data))


def encode_image_to_base64(image: Image.Image, fmt: str = "PNG") -> str:
    """Encode a PIL Image to base64 string."""
    buffer = io.BytesIO()
    image.save(buffer, format=fmt)
    buffer.seek(0)
    return base64.b64encode(buffer.read()).decode("utf-8")
