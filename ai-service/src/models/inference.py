"""
═══════════════════════════════════════════════════════
Models — Inference Engine
═══════════════════════════════════════════════════════

Placeholder for PyTorch/MONAI model loading and inference.
Replace with real model when ready.

Example integration:
    from monai.networks.nets import DenseNet121
    model = DenseNet121(spatial_dims=2, in_channels=1, out_channels=14)
    model.load_state_dict(torch.load("model.pth"))
"""

from src.utils.logging import get_logger

logger = get_logger(__name__)

_model = None


def load_models():
    """Load ML models into memory. Called during app startup."""
    global _model
    logger.info("Loading AI models (placeholder)...")

    # Future: Load real MONAI model
    # import torch
    # from monai.networks.nets import DenseNet121
    # _model = DenseNet121(spatial_dims=2, in_channels=1, out_channels=14)
    # _model.load_state_dict(torch.load(settings.model_cache_dir + "/chestxray.pth"))
    # _model.eval()

    _model = "placeholder"
    logger.info("Models loaded successfully")


def get_model():
    """Get the loaded model instance."""
    return _model
