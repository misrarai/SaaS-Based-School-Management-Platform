"""Run Alembic migrations automatically when the app starts.

Used on Vercel, where there is no shell to run `alembic upgrade head` by hand. Each cold start
calls `run_migrations_if_enabled()`. When the schema is already at head this costs one quick
query; when a new deploy ships a new migration, the first instance to start applies it.

Several serverless instances can cold-start at the same moment, so on PostgreSQL the upgrade
runs while holding a session-level advisory lock: one instance migrates and the rest wait,
then find nothing left to do.
"""

import logging
from pathlib import Path

from sqlalchemy import create_engine, text
from sqlalchemy.pool import NullPool

from app.core.config import is_serverless, normalize_database_url, settings

logger = logging.getLogger("app.migrate")

BACKEND_DIR = Path(__file__).resolve().parents[2]
# Arbitrary constant shared by every instance of this app (must just be stable).
_MIGRATION_LOCK_ID = 727_100_001


def migrations_enabled() -> bool:
    if settings.ENVIRONMENT == "testing":
        return False
    return settings.AUTO_MIGRATE or is_serverless()


def _alembic_config():
    from alembic.config import Config

    cfg = Config(str(BACKEND_DIR / "alembic.ini"))
    cfg.set_main_option("script_location", str(BACKEND_DIR / "alembic"))
    return cfg


def run_migrations() -> None:
    from alembic import command

    url = normalize_database_url(settings.DATABASE_URL)
    cfg = _alembic_config()

    if not url.startswith("postgresql"):
        command.upgrade(cfg, "head")
        return

    lock_engine = create_engine(url, poolclass=NullPool)
    try:
        with lock_engine.connect() as conn:
            conn.execute(text("SELECT pg_advisory_lock(:id)"), {"id": _MIGRATION_LOCK_ID})
            conn.commit()
            try:
                command.upgrade(cfg, "head")
            finally:
                conn.execute(text("SELECT pg_advisory_unlock(:id)"), {"id": _MIGRATION_LOCK_ID})
                conn.commit()
    finally:
        lock_engine.dispose()


def run_migrations_if_enabled() -> None:
    if not migrations_enabled():
        return
    try:
        run_migrations()
        logger.info("Database migrations are up to date")
    except Exception:
        # Do not take the whole API down: /health keeps answering and the real error is
        # visible in the Vercel function logs.
        logger.exception("Automatic database migration FAILED — check DATABASE_URL and the logs")
