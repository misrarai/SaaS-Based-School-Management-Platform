import secrets

from fastapi import APIRouter, Header, HTTPException, status

from app.core.config import settings
from app.core.scheduler import (
    generate_monthly_invoices_job,
    mark_overdue_invoices_job,
    send_fee_due_reminders_job,
)

router = APIRouter(prefix="/internal/cron", tags=["scheduled jobs"])


def _require_cron_secret(authorization: str | None) -> None:
    expected = f"Bearer {settings.CRON_SECRET}" if settings.CRON_SECRET else ""
    if not expected or not secrets.compare_digest(authorization or "", expected):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid cron authorization")


@router.get("/monthly-invoices")
def run_monthly_invoices(authorization: str | None = Header(default=None)) -> dict[str, str]:
    _require_cron_secret(authorization)
    generate_monthly_invoices_job()
    return {"status": "ok", "job": "monthly-invoices"}


@router.get("/fee-reminders")
def run_fee_reminders(authorization: str | None = Header(default=None)) -> dict[str, str]:
    _require_cron_secret(authorization)
    send_fee_due_reminders_job()
    return {"status": "ok", "job": "fee-reminders"}


@router.get("/overdue-invoices")
def run_overdue_invoices(authorization: str | None = Header(default=None)) -> dict[str, str]:
    _require_cron_secret(authorization)
    mark_overdue_invoices_job()
    return {"status": "ok", "job": "overdue-invoices"}
