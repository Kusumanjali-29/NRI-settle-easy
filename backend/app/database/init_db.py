"""Create database tables from the registered SQLAlchemy models."""

from sqlalchemy import Engine

from .base import Base
from .connection import get_engine


def init_db(engine: Engine | None = None) -> None:
    from .. import models  # noqa: F401 - register models with Base.metadata

    Base.metadata.create_all(bind=engine or get_engine())
