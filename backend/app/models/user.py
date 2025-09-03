from sqlalchemy import Column, Integer, String, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.db.session import Base
import enum
from app.models.join_request import JoinRequest

class Role(str, enum.Enum):
    ADMIN = "ADMIN"
    MEMBER = "MEMBER"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(Role), default=Role.MEMBER)
    org_id = Column(Integer, ForeignKey("organizations.id"))

    organization = relationship(
        "Organization",
        back_populates="users",
        foreign_keys=[org_id]
    )

    notes = relationship("Note", back_populates="creator")
    created_todos = relationship("Todo", foreign_keys="Todo.created_by", back_populates="creator")
    assigned_todos = relationship("Todo", foreign_keys="Todo.assigned_to", back_populates="assignee")

    join_requests = relationship("JoinRequest", back_populates="user")

    created_organizations = relationship(
        "Organization",
        back_populates="creator",
        foreign_keys="Organization.created_by"
    )
