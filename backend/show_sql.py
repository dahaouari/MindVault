# backend/show_sql.py
from sqlalchemy.schema import CreateTable
from models import Note
from database import engine

print(str(CreateTable(Note.__table__).compile(engine)))