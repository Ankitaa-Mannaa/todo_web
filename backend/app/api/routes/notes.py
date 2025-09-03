from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app import models, schemas
from app.auth.deps import get_current_payload, require_role
from app.auth.access import verify_org_access  

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create (Admin + Member, but check org access)
@router.post("/", response_model=schemas.note.NoteOut)
def create_note(note: schemas.note.NoteCreate, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], note.org_id, db)

    note_obj = models.note.Note(
        title=note.title,
        content=note.content,
        org_id=note.org_id,
        created_by=payload["sub"]
    )
    db.add(note_obj)
    db.commit()
    db.refresh(note_obj)
    return note_obj

# List
@router.get("/", response_model=list[schemas.note.NoteOut])
def list_notes(org_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], org_id, db)
    return db.query(models.note.Note).filter_by(org_id=org_id).all()

# Get by ID
@router.get("/{note_id}", response_model=schemas.note.NoteOut)
def get_note(note_id: int, org_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], org_id, db)
    note = db.query(models.note.Note).filter_by(id=note_id, org_id=org_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    return note

# Update (Admin + Member)
@router.put("/{note_id}", response_model=schemas.note.NoteOut)
def update_note(
    note_id: int,
    org_id: int,
    data: schemas.note.NoteUpdate,
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):

    verify_org_access(payload["sub"], payload["role"], org_id, db)

    note = db.query(models.note.Note).filter_by(id=note_id, org_id=org_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(note, field, value)

    db.commit()
    db.refresh(note)
    return note


# Delete (Admin only)
@router.delete("/{note_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_role("ADMIN"))])
def delete_note(note_id: int, org_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], org_id, db)

    note = db.query(models.note.Note).filter_by(id=note_id, org_id=org_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")

    db.delete(note)
    db.commit()
