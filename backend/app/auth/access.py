from fastapi import HTTPException
from sqlalchemy.orm import Session
from app import models

def verify_org_access(user_id: int, role: str, org_id: int, db: Session):

    if role == "ADMIN":
        org = db.query(models.organization.Organization).filter_by(
            id=org_id, created_by=user_id
        ).first()
        if not org:
            raise HTTPException(
                status_code=403, 
                detail="Admins can only access organizations they created"
            )
    else:  # MEMBER
        join_req = db.query(models.join_request.JoinRequest).filter_by(
            user_id=user_id, org_id=org_id, status=models.join_request.RequestStatus.APPROVED
        ).first()
        if not join_req:
            raise HTTPException(
                status_code=403, 
                detail="Join request not approved for this organization"
            )
