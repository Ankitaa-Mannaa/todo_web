from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app import models, schemas
from app.auth.deps import get_current_payload, require_role

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create
@router.post("/", response_model=schemas.note.NoteOut)
def create_note(note: schemas.note.NoteCreate, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    note_obj = models.note.Note(
        title=note.title,
        content=note.content,
        org_id=payload["org_id"],
        created_by=payload["sub"]
    )
    db.add(note_obj)
    db.commit()
    db.refresh(note_obj)
    return note_obj

# List
@router.get("/", response_model=list[schemas.note.NoteOut])
def list_notes(payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    return db.query(models.note.Note).filter_by(org_id=payload["org_id"]).all()

# Get by ID
@router.get("/{note_id}", response_model=schemas.note.NoteOut)
def get_note(note_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    note = db.query(models.note.Note).filter_by(id=note_id, org_id=payload["org_id"]).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note

# Update (ADMIN only)
@router.put("/{note_id}", response_model=schemas.note.NoteOut, dependencies=[Depends(require_role("ADMIN"))])
def update_note(note_id: int, data: schemas.note.NoteCreate, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    note = db.query(models.note.Note).filter_by(id=note_id, org_id=payload["org_id"]).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    note.title = data.title
    note.content = data.content
    db.commit()
    db.refresh(note)
    return note

# Delete (ADMIN only)
@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_role("ADMIN"))])
def delete_note(note_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    note = db.query(models.note.Note).filter_by(id=note_id, org_id=payload["org_id"]).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    db.delete(note)
    db.commit()
