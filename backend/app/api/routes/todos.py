from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app import models, schemas
from app.auth.deps import get_current_payload, require_role
from app.auth.access import verify_org_access  # NEW

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create (Admin only)
@router.post("/", response_model=schemas.todo.TodoOut, dependencies=[Depends(require_role("ADMIN"))])
def create_todo(todo: schemas.todo.TodoCreate, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], todo.org_id, db)

    todo_obj = models.todo.Todo(
        title=todo.title,
        content=todo.content,
        status=todo.status,
        due_date=todo.due_date,
        org_id=todo.org_id,
        created_by=payload["sub"],
        assigned_to=todo.assigned_to
    )
    db.add(todo_obj)
    db.commit()
    db.refresh(todo_obj)
    return todo_obj

# List
@router.get("/", response_model=list[schemas.todo.TodoOut])
def list_todos(org_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], org_id, db)
    return db.query(models.todo.Todo).filter_by(org_id=org_id).all()

# Get by ID
@router.get("/{todo_id}", response_model=schemas.todo.TodoOut)
def get_todo(todo_id: int, org_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], org_id, db)
    todo = db.query(models.todo.Todo).filter_by(id=todo_id, org_id=org_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo

# Update (Admin + Member)
@router.put("/{todo_id}", response_model=schemas.todo.TodoOut)
def update_todo(
    todo_id: int,
    org_id: int,
    data: schemas.todo.TodoUpdate,
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):
    # ensure Admin or Member has access to this org
    verify_org_access(payload["sub"], payload["role"], org_id, db)

    todo = db.query(models.todo.Todo).filter_by(id=todo_id, org_id=org_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(todo, field, value)

    db.commit()
    db.refresh(todo)
    return todo


# Delete (Admin only)
@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_role("ADMIN"))])
def delete_todo(todo_id: int, org_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    verify_org_access(payload["sub"], payload["role"], org_id, db)

    todo = db.query(models.todo.Todo).filter_by(id=todo_id, org_id=org_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    db.delete(todo)
    db.commit()
