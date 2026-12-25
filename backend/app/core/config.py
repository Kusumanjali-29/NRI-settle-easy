"""Application settings, loaded from environment / backend/.env."""

from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=BACKEND_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # PostgreSQL is the team's database. Override with DATABASE_URL in .env
    # or in the deployment environment.
    database_url: str = (
        "postgresql+psycopg2://nri:nri@localhost:5432/nri_settle_easy"
    )
    # Set a strong random value via SECRET_KEY before deploying anywhere.
    secret_key: str = "dev-only-change-me-in-production"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60


settings = Settings()
