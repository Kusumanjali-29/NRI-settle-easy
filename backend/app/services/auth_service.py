"""Persistence and authentication logic for user accounts."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..core.security import hash_password, verify_password
from ..models import User
from ..schemas.auth import UserRegister


class UserAlreadyExistsError(Exception):
    """Raised when registering an email that is already taken."""


class InvalidCredentialsError(Exception):
    """Raised when email or password does not match an account."""


class AuthService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_by_id(self, user_id: int) -> User | None:
        return self.db.get(User, user_id)

    def get_by_email(self, email: str) -> User | None:
        return self.db.execute(select(User).where(User.email == email)).scalar_one_or_none()

    def create_user(self, payload: UserRegister) -> User:
        if self.get_by_email(str(payload.email)) is not None:
            raise UserAlreadyExistsError("An account with this email already exists")
        user = User(
            full_name=payload.full_name,
            email=str(payload.email),
            phone=payload.phone,
            password_hash=hash_password(payload.password),
        )
        self.db.add(user)
        try:
            self.db.commit()
        except IntegrityError as exc:
            self.db.rollback()
            raise UserAlreadyExistsError(
                "An account with this email already exists"
            ) from exc
        self.db.refresh(user)
        return user

    def authenticate(self, email: str, password: str) -> User:
        user = self.get_by_email(email)
        if user is None or not verify_password(password, user.password_hash):
            raise InvalidCredentialsError("Invalid email or password")
        return user


def get_auth_service(db: Session) -> AuthService:
    return AuthService(db)
