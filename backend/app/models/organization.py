from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.db.session import Base

class Organization(Base):
    __tablename__ = "organizations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)

    users = relationship("User", back_populates="organization")
    notes = relationship("Note", back_populates="organization")
    todos = relationship("Todo", back_populates="organization")
    requests = relationship("JoinRequest", back_populates="organization")
