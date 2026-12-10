# backend/tests/conftest.py
import pytest
from fastapi.testclient import TestClient
from sqlalchemy.engine import make_url
from sqlmodel import SQLModel, Session, create_engine

from config import TEST_DATABASE_URL
from database import get_session
from main import app
import models

# Seguretat: comprovem que estem a la BBDD de proves
assert make_url(TEST_DATABASE_URL).database.endswith("_test"), "ERROR: TEST_DATABASE_URL no apunta a una BBDD de proves (_test)"

test_engine = create_engine(TEST_DATABASE_URL, pool_pre_ping=True)

@pytest.fixture
def session():
    SQLModel.metadata.drop_all(test_engine)
    SQLModel.metadata.create_all(test_engine)
    with Session(test_engine) as s:
        yield s
    SQLModel.metadata.drop_all(test_engine)

@pytest.fixture
def client(session):
    def override_get_session():
        return session
    app.dependency_overrides[get_session] = override_get_session
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()