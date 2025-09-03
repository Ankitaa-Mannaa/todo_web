from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class TodoBase(BaseModel):
    title: str
    content: str
    due_date: Optional[datetime] = None
    status: str = "not started"   # "not started", "working", "completed"
    assigned_to: Optional[int] = None   # None = assigned to all

class TodoCreate(TodoBase):
    org_id: int

class TodoUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    due_date: Optional[datetime] = None
    status: Optional[str] = None
    assigned_to: Optional[int] = None

class TodoOut(TodoBase):
    id: int
    org_id: int
    created_by: int
    class Config:
        from_attributes = True
