from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import NullPool, StaticPool

from app.core.config import is_serverless, normalize_database_url, settings


def build_engine(database_url: str | None = None) -> Engine:
    url = normalize_database_url(database_url or settings.DATABASE_URL)
    if not url.startswith("sqlite"):
        if is_serverless():
            # Every serverless instance would otherwise hold its own pool of idle connections
            # and quickly exhaust the database's connection limit. Open per request instead;
            # use the provider's *pooled* connection string (Neon/Supabase pooler) for speed.
            # prepare_threshold=None: transaction-mode poolers (Supabase :6543, PgBouncer) do not
            # support psycopg's automatic server-side prepared statements.
            connect_args = {"prepare_threshold": None} if url.startswith("postgresql+psycopg://") else {}
            return create_engine(url, poolclass=NullPool, pool_pre_ping=True, connect_args=connect_args)
        return create_engine(url, pool_pre_ping=True, pool_recycle=1800, pool_size=5, max_overflow=0)

    kwargs = {"connect_args": {"check_same_thread": False}}
    if ":memory:" in url:
        # In-memory SQLite is per-connection; pin a single shared connection via
        # StaticPool so the FastAPI test client (which runs endpoints in a worker
        # thread) sees the same database instead of a fresh empty one each time.
        kwargs["poolclass"] = StaticPool
    return create_engine(url, **kwargs)


engine = build_engine()
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
