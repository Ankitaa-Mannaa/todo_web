from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.auth.jwt import decode_access_token
from app import models, schemas
from fastapi.security import OAuth2PasswordBearer

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_payload(token: str = Depends(oauth2_scheme)):
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")
    return payload

# Member → send join request
@router.post("/", response_model=schemas.join_request.JoinRequestOut)
def request_to_join(
    req: schemas.join_request.JoinRequestCreate,
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):
    join_req = models.join_request.JoinRequest(user_id=payload["sub"], org_id=req.org_id)
    db.add(join_req)
    db.commit()
    db.refresh(join_req)
    return join_req

# Admin → list all join requests
@router.get("/", response_model=list[schemas.join_request.JoinRequestOut])
def list_requests(
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):
    if payload["role"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Only admins can view join requests")

    return db.query(models.join_request.JoinRequest).all()

# Admin → approve request
@router.post("/{request_id}/approve")
def approve_request(
    request_id: int,
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):
    if payload["role"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Only admins can approve requests")

    join_req = db.query(models.join_request.JoinRequest).get(request_id)
    if not join_req:
        raise HTTPException(status_code=404, detail="Request not found")

    join_req.status = models.join_request.RequestStatus.APPROVED
    user = db.query(models.user.User).get(join_req.user_id)
    user.org_id = join_req.org_id

    db.commit()
    return {"message": "Request approved"}

# Admin → reject request
@router.post("/{request_id}/reject")
def reject_request(
    request_id: int,
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):
    if payload["role"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Only admins can reject requests")

    join_req = db.query(models.join_request.JoinRequest).get(request_id)
    if not join_req:
        raise HTTPException(status_code=404, detail="Request not found")

    join_req.status = models.join_request.RequestStatus.REJECTED
    db.commit()
    return {"message": "Request rejected"}
