from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.session import Base
from app.models.join_request import JoinRequest

class Organization(Base):
    __tablename__ = "organizations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    created_by = Column(Integer, ForeignKey("users.id"))

    # this one points to User.org_id
    users = relationship(
        "User",
        back_populates="organization",
        foreign_keys="User.org_id"
    )

    creator = relationship(
        "User",
        back_populates="created_organizations",
        foreign_keys=[created_by]
    )

    notes = relationship("Note", back_populates="organization")
    todos = relationship("Todo", back_populates="organization")
    join_requests = relationship("JoinRequest", back_populates="organization")

