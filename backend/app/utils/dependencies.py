"""FastAPI dependency providers."""

from collections.abc import Iterator

from fastapi import Depends
from sqlalchemy.orm import Session

from ..database.connection import get_session_factory
from ..services.relocation_service import RelocationService


def get_db() -> Iterator[Session]:
    session = get_session_factory()()
    try:
        yield session
    finally:
        session.close()


def get_relocation_service(
    db: Session = Depends(get_db),
) -> RelocationService:
    return RelocationService(db)
