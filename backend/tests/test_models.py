# backend/tests/test_models.py
from sqlmodel import select
from models import Note

def test_note_tablename_i_columnes():
    assert Note.__tablename__ == "note"
    columnes = set(Note.__table__.columns.keys())
    assert columnes == {"id", "title", "content", "tag"}

def test_note_tag_per_defecte():
    nota = Note(title="Hola", content="Món")
    assert nota.tag == "general"

def test_desar_i_consultar_nota(session):
    nota = Note(title="Hola", content="Món", tag="test")
    session.add(nota)
    session.commit()
    session.refresh(nota)
    assert nota.id is not None
    resultat = session.exec(select(Note)).all()
    assert len(resultat) == 1
    assert resultat[0].title == "Hola"