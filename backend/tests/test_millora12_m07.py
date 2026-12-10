# backend/tests/test_millora12_m07.py
from sqlalchemy.exc import OperationalError
from database import get_session
from main import app


class SessioCaiguda:
    def execute(self, *args, **kwargs):
        raise OperationalError("SELECT 1", {}, Exception("connection refused"))


def test_health_amb_la_bbdd_disponible(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}


def test_health_sense_bbdd_respon_503(client):
    app.dependency_overrides[get_session] = lambda: SessioCaiguda()
    response = client.get("/health")
    assert response.status_code == 503
    assert response.json() == {"status": "error", "database": "unreachable"}