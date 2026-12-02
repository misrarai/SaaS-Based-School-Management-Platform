import json
import os
from functools import lru_cache
from typing import Annotated

from pydantic import AliasChoices, Field, field_validator, model_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

_INSECURE_JWT_DEFAULT = "change-me-in-.env-this-is-not-a-secure-default"


def is_serverless() -> bool:
    """True when running inside a Vercel serverless function (read-only code dir, no long-lived
    processes). Vercel sets VERCEL=1 in every build and runtime environment."""
    return os.environ.get("VERCEL") == "1"


def normalize_database_url(url: str) -> str:
    """Use the installed psycopg v3 driver for common provider PostgreSQL URLs."""
    url = url.strip().strip('"').strip("'")
    if url.startswith("postgresql+psycopg2://"):
        return "postgresql+psycopg://" + url.removeprefix("postgresql+psycopg2://")
    if url.startswith("postgres://"):
        return "postgresql+psycopg://" + url.removeprefix("postgres://")
    if url.startswith("postgresql://"):
        return "postgresql+psycopg://" + url.removeprefix("postgresql://")
    return url


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    @model_validator(mode="after")
    def _reject_insecure_production_config(self) -> "Settings":
        """Refuse to start in production when the config is demonstrably insecure.

        Gated on ENVIRONMENT == 'production' so local dev and the test suite
        (conftest.py sets ENVIRONMENT=testing) are never affected.
        """
        if self.ENVIRONMENT != "production":
            return self
        errors: list[str] = []
        if self.JWT_SECRET in (_INSECURE_JWT_DEFAULT, "") or len(self.JWT_SECRET) < 32:
            errors.append(
                "JWT_SECRET is the insecure default or fewer than 32 characters — "
                "set a cryptographically random value in .env"
            )
        if self.DATABASE_URL.startswith("sqlite"):
            errors.append(
                "DATABASE_URL is SQLite — use a PostgreSQL URL in production"
            )
        localhost_origins = [o for o in self.CORS_ORIGINS if "localhost" in o or "127.0.0.1" in o]
        if localhost_origins:
            errors.append(
                f"CORS_ORIGINS contains localhost entries {localhost_origins} — "
                "remove them and list only your production domain(s)"
            )
        if errors:
            bullet = "\n  • "
            raise ValueError(
                f"Production config is insecure — fix these before starting:{bullet}"
                + bullet.join(errors)
            )
        return self

    APP_NAME: str = "Online Teaching Academy Management & Learning Platform"
    ENVIRONMENT: str = "development"

    # DATABASE_URL wins; otherwise fall back to POSTGRES_URL, which the Vercel Neon/Supabase
    # integrations add automatically (Neon's POSTGRES_URL is already the pooled connection).
    DATABASE_URL: str = Field(
        default="sqlite:///./app.db",
        validation_alias=AliasChoices("DATABASE_URL", "POSTGRES_URL"),
    )

    JWT_SECRET: str = _INSECURE_JWT_DEFAULT
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_EXPIRE_MINUTES: int = 15
    JWT_REFRESH_EXPIRE_DAYS: int = 14

    # Accepts a JSON list (["https://a.com","https://b.com"]) or a comma-separated string
    # (https://a.com,https://b.com) so it is hard to get wrong in the Vercel dashboard.
    CORS_ORIGINS: Annotated[list[str], NoDecode] = ["http://localhost:5173"]
    # Optional regex for extra allowed origins, e.g. Vercel preview deployments:
    # ^https://my-frontend(-[a-z0-9-]+)?\.vercel\.app$
    CORS_ORIGIN_REGEX: str | None = None

    # Run `alembic upgrade head` automatically when the app starts. Always on for Vercel
    # deployments (see app/db/migrate.py); set true to enable it on any other server.
    AUTO_MIGRATE: bool = False

    # Where uploaded files are written. Empty = app/static/uploads locally and /tmp/uploads on
    # Vercel (the only writable directory there — files are NOT permanent on serverless).
    UPLOAD_DIR: str | None = None

    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def _parse_cors_origins(cls, value: object) -> object:
        if isinstance(value, str):
            raw = value.strip()
            if raw.startswith("["):
                value = json.loads(raw)
            else:
                value = [part for part in raw.split(",")]
        if isinstance(value, list):
            # Browsers send the Origin header without a trailing slash; a stray "/" would
            # silently break CORS, so normalise it away.
            return [str(o).strip().strip('"').rstrip("/") for o in value if str(o).strip()]
        return value

    # Public app URL used to build links inside verification/reset emails.
    FRONTEND_URL: str = "http://localhost:5173"
    # Used to authenticate Vercel Cron requests; leave unset for non-Vercel deployments.
    CRON_SECRET: str | None = None

    # Off by default so admin-provisioned teacher/student/parent accounts (the vast majority —
    # nobody but the admin clicks a link on their behalf) are never locked out. Only the
    # self-service tenant-onboarding admin goes through real email verification; turn this on
    # once the academy has real SMTP credentials and wants to enforce it at login.
    REQUIRE_EMAIL_VERIFICATION: bool = False

    SMTP_HOST: str | None = None
    SMTP_PORT: int = 587
    SMTP_USER: str | None = None
    SMTP_PASSWORD: str | None = None
    SMTP_FROM_EMAIL: str | None = None
    SMTP_USE_TLS: bool = True

    # Meta WhatsApp Business Platform Cloud API — see app/services/whatsapp_service.py.
    WHATSAPP_ACCESS_TOKEN: str | None = None
    WHATSAPP_PHONE_NUMBER_ID: str | None = None
    WHATSAPP_BUSINESS_ACCOUNT_ID: str | None = None
    WHATSAPP_API_VERSION: str = "v21.0"
    WHATSAPP_API_BASE_URL: str = "https://graph.facebook.com"
    # Business-initiated messages outside a 24h customer-service window must use a pre-approved
    # Meta template — see WhatsAppService.send_template. Register this template name/language in
    # the Meta Business Manager before going live; both are configurable, not hard-coded, since
    # the approved name/language is decided per-academy in Meta's own dashboard.
    WHATSAPP_TEMPLATE_NAME: str = "school_notification"
    WHATSAPP_TEMPLATE_LANGUAGE: str = "en_US"

    # JazzCash Payment Gateway (HTTP-POST hosted-checkout integration) — see
    # app/services/jazzcash_service.py. Merchant ID/Password/Integrity Salt and the exact
    # checkout/inquiry URLs come from JazzCash's merchant onboarding (sandbox vs. live differ);
    # the sandbox host below is JazzCash's publicly documented sandbox domain — confirm the exact
    # path against your merchant integration guide before relying on it.
    JAZZCASH_MERCHANT_ID: str | None = None
    JAZZCASH_PASSWORD: str | None = None
    JAZZCASH_INTEGRITY_SALT: str | None = None
    JAZZCASH_CHECKOUT_URL: str = "https://sandbox.jazzcash.com.pk/CustomerPortal/transactionmanagement/merchantform/"
    JAZZCASH_INQUIRY_URL: str = "https://sandbox.jazzcash.com.pk/ApplicationAPI/API/2.0/Inquiry/OnlineInquiry"
    JAZZCASH_RETURN_URL: str | None = None  # our backend callback — see payment_gateway.py
    JAZZCASH_VERSION: str = "1.1"
    JAZZCASH_TXN_TYPE: str = "MWALLET"
    JAZZCASH_BANK_ID: str = "TBANK"
    JAZZCASH_PRODUCT_ID: str = "RETL"
    JAZZCASH_TXN_EXPIRY_MINUTES: int = 60

    TWILIO_ACCOUNT_SID: str | None = None
    TWILIO_AUTH_TOKEN: str | None = None
    TWILIO_SMS_FROM: str | None = None

    JITSI_APP_ID: str | None = None
    JITSI_JWT_SECRET: str | None = None
    # Hostname only — no scheme, no trailing slash.
    # Public Jitsi: meet.jit.si  |  Self-hosted: jitsi.yourdomain.com
    JITSI_DOMAIN: str = "meet.jit.si"

    # Google Calendar API (Google Meet link generation) — see app/services/google_calendar_service.py.
    # GOOGLE_CLIENT_ID/SECRET are one OAuth app shared by the whole deployment (created once in
    # Google Cloud Console); each tenant separately authorizes it against their own Google account
    # and that per-tenant refresh token is stored in the google_calendar_connections table, never
    # here — a single school's Google account must never be shared across tenants.
    GOOGLE_CLIENT_ID: str | None = None
    GOOGLE_CLIENT_SECRET: str | None = None
    GOOGLE_REDIRECT_URI: str | None = None
    # Default calendar for a tenant that hasn't set anything more specific during authorization.
    GOOGLE_CALENDAR_ID: str = "primary"


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
