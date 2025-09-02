from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from app.db.session import SessionLocal
from app import models, schemas
from app.auth.hashing import hash_password, verify_password
from app.auth.jwt import create_access_token
from sqlalchemy.exc import IntegrityError

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/signup", response_model=schemas.user.UserOut)
def signup(user: schemas.user.UserCreate, db: Session = Depends(get_db)):
    # check if email already exists
    existing_user = db.query(models.user.User).filter_by(email=user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    org = db.query(models.organization.Organization).filter_by(name=user.org_name).first()
    if not org:
        org = models.organization.Organization(name=user.org_name)
        db.add(org)
        db.commit()
        db.refresh(org)

    db_user = models.user.User(
        username=user.username,
        email=user.email,
        hashed_password=hash_password(user.password),
        role=user.role
    )
    db.add(db_user)

    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Username or email already exists")

    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=schemas.auth.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.user.User).filter_by(username=form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": str(user.id), "role": user.role.value, "org_id": user.org_id})
    return {"access_token": token, "token_type": "bearer"}