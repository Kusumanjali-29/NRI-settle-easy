"""Create tables directly from the ORM metadata (for tests / local bootstrapping).

Alembic migrations in ``backend/alembic`` remain the source of truth for
PostgreSQL deployments; use ``alembic upgrade head`` there.
"""

from sqlalchemy import Engine

from .base import Base
from .connection import get_engine
import app.models  # noqa: F401 - register models on Base.metadata


def init_db(engine: Engine | None = None) -> None:
    Base.metadata.create_all(bind=engine or get_engine())
