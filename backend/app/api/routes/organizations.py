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

@router.post("/", response_model=schemas.organization.OrganizationOut)
def create_org(
    org: schemas.organization.OrganizationCreate,
    payload: dict = Depends(get_current_payload),
    db: Session = Depends(get_db)
):
    if payload["role"] != "ADMIN":
        raise HTTPException(status_code=403, detail="Only admins can create orgs")

    org_obj = models.organization.Organization(name=org.name, created_by=payload["sub"])
    db.add(org_obj)
    db.commit()
    db.refresh(org_obj)
    return org_obj

@router.get("/", response_model=list[schemas.organization.OrganizationOut])
def list_orgs(payload: dict = Depends(get_current_payload), db: Session = Depends(get_db)):
    if payload["role"] == "ADMIN":
        return db.query(models.organization.Organization).filter_by(created_by=payload["sub"]).all()
    else:  # MEMBER
        return db.query(models.organization.Organization).all()

