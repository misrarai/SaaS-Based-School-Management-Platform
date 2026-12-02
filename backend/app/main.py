import logging
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware

from app.api.v1.router import api_router
from app.core.config import settings
from app.core.exceptions import register_exception_handlers
from app.core.rate_limit import limiter
from app.core.scheduler import shutdown_scheduler, start_scheduler
from app.db.migrate import run_migrations_if_enabled
from app.services.upload_service import UPLOAD_ROOT

logging.basicConfig(level=logging.INFO, format="%(levelname)s [%(name)s] %(message)s")

# Runs once per process (= once per Vercel cold start) before any request is served. Done at
# import time rather than in the lifespan so it happens even if the host skips ASGI lifespan.
run_migrations_if_enabled()


@asynccontextmanager
async def lifespan(_app: FastAPI):
    start_scheduler()
    yield
    shutdown_scheduler()


app = FastAPI(title=settings.APP_NAME, lifespan=lifespan)

# Attach the rate-limiter to app state so slowapi can find it.
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)  # type: ignore[arg-type]
app.add_middleware(SlowAPIMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_origin_regex=settings.CORS_ORIGIN_REGEX or None,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

register_exception_handlers(app)
app.include_router(api_router)

# Uploaded files. On Vercel the code directory is read-only, so UPLOAD_ROOT points at /tmp
# there (see upload_service). Never let a filesystem error stop the API from booting.
try:
    UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
except OSError:
    logging.getLogger("app").warning("Upload directory %s is not writable", UPLOAD_ROOT)
app.mount("/static/uploads", StaticFiles(directory=UPLOAD_ROOT, check_dir=False), name="uploads")

static_dir = Path(__file__).resolve().parent / "static"
if static_dir.is_dir():
    app.mount("/static", StaticFiles(directory=static_dir), name="static")


@app.get("/")
def root() -> dict:
    return {"status": "ok", "service": settings.APP_NAME, "docs": "/docs"}


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/health/db")
def health_db() -> dict:
    """Quick deploy check: confirms the database is reachable and migrated."""
    from sqlalchemy import text

    from app.db.session import engine

    try:
        with engine.connect() as conn:
            version = conn.execute(text("SELECT version_num FROM alembic_version")).scalar()
        return {"status": "ok", "migration": version}
    except Exception as exc:  # noqa: BLE001
        return {"status": "error", "detail": type(exc).__name__}
