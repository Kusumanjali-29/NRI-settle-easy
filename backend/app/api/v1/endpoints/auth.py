"""Registration, login, and current-user endpoints."""

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from ....core.security import create_access_token
from ....schemas.auth import Token, UserPublic, UserRegister
from ....services.user_service import (
    InvalidCredentialsError,
    UserAlreadyExistsError,
    UserService,
)
from ....utils.dependencies import get_current_user, get_db

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post(
    "/register",
    response_model=UserPublic,
    status_code=status.HTTP_201_CREATED,
    summary="Register a new user",
)
def register(
    payload: UserRegister,
    db: Session = Depends(get_db),
) -> UserPublic:
    try:
        return UserService(db).create_user(payload)
    except UserAlreadyExistsError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail=str(exc)
        ) from exc


@router.post(
    "/login",
    response_model=Token,
    summary="Log in and receive a bearer token",
)
def login(
    form: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
) -> Token:
    try:
        user = UserService(db).authenticate(form.username, form.password)
    except InvalidCredentialsError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(exc),
            headers={"WWW-Authenticate": "Bearer"},
        ) from exc
    return Token(access_token=create_access_token(user.id))


@router.get("/me", response_model=UserPublic, summary="Get the current user")
def read_current_user(current_user=Depends(get_current_user)) -> UserPublic:
    return UserPublic.model_validate(current_user)
