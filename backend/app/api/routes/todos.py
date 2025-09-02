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
@router.post("/", response_model=schemas.todo.TodoOut)
def create_todo(todo: schemas.todo.TodoCreate, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    todo_obj = models.todo.Todo(
        task=todo.task,
        org_id=payload["org_id"],
        created_by=payload["sub"]
    )
    db.add(todo_obj)
    db.commit()
    db.refresh(todo_obj)
    return todo_obj

# List
@router.get("/", response_model=list[schemas.todo.TodoOut])
def list_todos(payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    return db.query(models.todo.Todo).filter_by(org_id=payload["org_id"]).all()

# Get by ID
@router.get("/{todo_id}", response_model=schemas.todo.TodoOut)
def get_todo(todo_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    todo = db.query(models.todo.Todo).filter_by(id=todo_id, org_id=payload["org_id"]).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo

# Update (ADMIN only)
@router.put("/{todo_id}", response_model=schemas.todo.TodoOut, dependencies=[Depends(require_role("ADMIN"))])
def update_todo(todo_id: int, data: schemas.todo.TodoCreate, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    todo = db.query(models.todo.Todo).filter_by(id=todo_id, org_id=payload["org_id"]).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    todo.task = data.task
    db.commit()
    db.refresh(todo)
    return todo

# Delete (ADMIN only)
@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_role("ADMIN"))])
def delete_todo(todo_id: int, payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    todo = db.query(models.todo.Todo).filter_by(id=todo_id, org_id=payload["org_id"]).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    db.delete(todo)
    db.commit()
