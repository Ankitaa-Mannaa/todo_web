from pydantic import BaseModel, EmailStr
from enum import Enum
from typing import Optional

class Role(str, Enum):
    ADMIN = "ADMIN"
    MEMBER = "MEMBER"

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str
    role: Role

class UserOut(UserBase):
    id: int
    role: Role
    org_id: Optional[int]  

    class Config:
        from_attributes = True   
