from app.core.config import settings


def test_cron_routes_require_secret_and_run_job(client, monkeypatch):
    from app.api.v1.endpoints import cron

    calls = []
    monkeypatch.setattr(settings, "CRON_SECRET", "test-cron-secret")
    monkeypatch.setattr(cron, "generate_monthly_invoices_job", lambda: calls.append("monthly-invoices"))

    path = "/api/v1/internal/cron/monthly-invoices"
    assert client.get(path).status_code == 401
    assert client.get(path, headers={"Authorization": "Bearer wrong"}).status_code == 401

    response = client.get(path, headers={"Authorization": "Bearer test-cron-secret"})
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "job": "monthly-invoices"}
    assert calls == ["monthly-invoices"]
