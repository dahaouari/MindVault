# backend/tests/test_database.py
from sqlalchemy import text
from database import engine

def test_connecta_a_mindvault():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT current_database()"))
        assert result.scalar() == "mindvault"

def test_dialect_postgresql():
    assert engine.dialect.name == "postgresql"