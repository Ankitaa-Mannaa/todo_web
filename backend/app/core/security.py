from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.auth.jwt import get_current_user  # your existing function
from app.schemas.user import Role
from app.models.user import User

def require_user(db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> User:
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user

def require_role(*roles: Role):
    def _inner(user: User = Depends(require_user)):
        if user.role not in roles:
            raise HTTPException(status_code=403, detail="Insufficient role")
        return user
    return _inner

def org_scoped_filter(query, org_id: int):
    # helper to DRY org scoping, use in routers
    return query.filter_by(organization_id=org_id)
