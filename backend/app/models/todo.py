from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.session import Base

class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    content = Column(String, nullable=False)
    status = Column(String, default="not started")
    due_date = Column(DateTime, nullable=True)

    org_id = Column(Integer, ForeignKey("organizations.id"))
    created_by = Column(Integer, ForeignKey("users.id"))
    assigned_to = Column(Integer, ForeignKey("users.id"), nullable=True)

    organization = relationship("Organization", back_populates="todos")
    creator = relationship("User", foreign_keys=[created_by], back_populates="created_todos")
    assignee = relationship("User", foreign_keys=[assigned_to], back_populates="assigned_todos")
