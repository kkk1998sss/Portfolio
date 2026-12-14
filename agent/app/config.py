import os
from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class Settings:
    database_url: str | None
    cors_origins: tuple[str, ...]
    jobfit_provider: str
    openai_base_url: str
    openai_api_key: str | None
    openai_model: str


def get_settings() -> Settings:
    cors = os.getenv("JOBFIT_CORS_ORIGINS", "http://localhost:3000")
    return Settings(
        database_url=os.getenv("DATABASE_URL"),
        cors_origins=tuple(origin.strip() for origin in cors.split(",") if origin.strip()),
        jobfit_provider=os.getenv("JOBFIT_PROVIDER", "demo").strip().lower(),
        openai_base_url=os.getenv("JOBFIT_OPENAI_BASE_URL", "https://api.openai.com/v1").rstrip("/"),
        openai_api_key=os.getenv("JOBFIT_OPENAI_API_KEY"),
        openai_model=os.getenv("JOBFIT_OPENAI_MODEL", "gpt-4o-mini"),
    )
