"""FastAPI dependencies for database sessions and authenticated users."""

from collections.abc import Iterator

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from ..core.security import decode_access_token
from ..database.connection import get_session_factory
from ..models import User
from ..services.relocation_service import RelocationService
from ..services.user_service import UserService

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/login")

_UNAUTHORIZED = HTTPException(
    status_code=status.HTTP_401_UNAUTHORIZED,
    detail="Could not validate credentials",
    headers={"WWW-Authenticate": "Bearer"},
)


def get_db() -> Iterator[Session]:
    session = get_session_factory()()
    try:
        yield session
    finally:
        session.close()


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    user_id = decode_access_token(token)
    if user_id is None:
        raise _UNAUTHORIZED
    user = UserService(db).get_by_id(user_id)
    if user is None:
        raise _UNAUTHORIZED
    return user


def get_relocation_service(db: Session = Depends(get_db)) -> RelocationService:
    return RelocationService(db)
