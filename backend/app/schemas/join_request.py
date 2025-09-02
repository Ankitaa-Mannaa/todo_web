from pydantic import BaseModel
from enum import Enum

class RequestStatus(str, Enum):
    PENDING = "PENDING"
    APPROVED = "APPROVED"
    REJECTED = "REJECTED"
 
class JoinRequestCreate(BaseModel):
    org_id: int

class JoinRequestOut(BaseModel):
    id: int
    user_id: int
    org_id: int
    status: RequestStatus

    class Config:
        from_attributes = True
