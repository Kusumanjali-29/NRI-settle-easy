import os
from datetime import datetime, timezone
from pathlib import Path

from fastapi import HTTPException
from sqlalchemy import DateTime, Integer, String, create_engine, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.security import create_access_token, hash_password, verify_password
from app.schemas.auth import (
    RegisterRequest, LoginRequest, UserResponse, LoginResponse,
)

ROOT = Path(__file__).resolve().parents[2]
url = os.environ.get("AUTH_DATABASE_URL", "sqlite:///" + (ROOT / "auth.db").as_posix())
options = {}
if url.startswith("sqlite"):
    options["connect_args"] = {"check_same_thread": False}
    if url in ("sqlite://", "sqlite:///:memory:"):
        options["poolclass"] = StaticPool
engine = create_engine(url, **options)
SessionLocal = sessionmaker(bind=engine, autoflush=False)


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(320), unique=True, nullable=False)
    phone: Mapped[str] = mapped_column(String(20), nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )


class RevokedToken(Base):
    __tablename__ = "revoked_tokens"
    jti: Mapped[str] = mapped_column(String(36), primary_key=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)


def init_db():
    Base.metadata.create_all(engine)


def get_db():
    with SessionLocal() as db:
        yield db


_DUMMY_HASH = hash_password("unused-dummy-password")


def register_user(payload, db):
    email = str(payload.email).strip().lower()
    user = User(full_name=payload.full_name, email=email, phone=payload.phone,
                hashed_password=hash_password(payload.password.get_secret_value()))
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        if db.scalar(select(User.id).where(User.email == email)) is not None:
            raise HTTPException(status_code=409, detail="Email already registered.")
        raise
    db.refresh(user)
    return user


def authenticate_user(payload, db):
    user = db.scalar(select(User).where(User.email == str(payload.email).strip().lower()))
    valid = verify_password(payload.password.get_secret_value(), user.hashed_password if user else _DUMMY_HASH)
    if not user or not valid:
        raise HTTPException(status_code=401, detail="Invalid email or password.",
                            headers={"WWW-Authenticate": "Bearer"})
    return LoginResponse(access_token=create_access_token(user.id), user=UserResponse.model_validate(user))
