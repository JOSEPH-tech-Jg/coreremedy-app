import secrets

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "COREREMEDY API"
    version: str = "0.2.0"

    # Defaults to SQLite for local dev; set DATABASE_URL to a PostgreSQL DSN in prod,
    # e.g. postgresql://user:pass@localhost:5432/coreremedy
    database_url: str = "sqlite:///./coreremedy.db"

    # JWT — ALWAYS override in production. We fail fast here if you ship the default.
    jwt_secret: str = "change-me-in-production-in-this-repo-only"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24
    # Frontend base URL used to build password-reset links in emails.
    frontend_url: str = "http://localhost:3000"

    # CORS origins for the Next.js frontend.
    cors_origins: list[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
    ]

    # ---- Email delivery ----
    # choose: "dev" (print to console) | "smtp" | "resend"
    email_provider: str = "dev"
    # For "resend": Resend API key (https://resend.com)
    resend_api_key: str = ""
    # For "smtp": standard SMTP settings
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_use_tls: bool = True
    # From address used in production emails
    email_from: str = "COREREMEDY <no-reply@coreremedy.app>"

    # ---- Observability ----
    sentry_dsn: str = ""
    environment: str = "development"

    # Enforce HaveIBeenPwned breach checks on registration. Off in tests/local to
    # keep the suite offline and fast; strongly recommended in production.
    enforce_password_breach: bool = True

    @property
    def is_production(self) -> bool:
        return self.environment.lower() in {"production", "prod"}

    @property
    def jwt_sign_key(self) -> str:
        return self.jwt_secret


def _validate(s: Settings) -> Settings:
    if s.is_production and "change-me-in-production" in s.jwt_secret:
        raise RuntimeError(
            "Refusing to start in production: JWT_SECRET is still the insecure default. "
            "Set JWT_SECRET to a long random value."
        )
    return s


settings = _validate(Settings())