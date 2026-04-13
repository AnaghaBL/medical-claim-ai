"""
═══════════════════════════════════════════════════════
AI Service — Configuration
═══════════════════════════════════════════════════════
"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    ai_service_port: int = 8000
    model_cache_dir: str = "./model_cache"
    log_level: str = "INFO"

    class Config:
        env_file = ".env"


settings = Settings()
