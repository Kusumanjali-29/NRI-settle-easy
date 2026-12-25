"""SQLAlchemy model for saved relocation plans."""

from datetime import date

from sqlalchemy import Boolean, Date, JSON, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from ..database.base import Base


class RelocationPlanModel(Base):
    __tablename__ = "relocation_plans"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    title: Mapped[str | None] = mapped_column(String(150), nullable=True)
    relocation_preference: Mapped[str] = mapped_column(String(30), nullable=False)
    planned_date: Mapped[date] = mapped_column(Date, nullable=False)
    date_flexible: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    target_arrival_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    origin_country: Mapped[str | None] = mapped_column(String(100), nullable=True)
    destination_city: Mapped[str | None] = mapped_column(String(100), nullable=True)
    destination_state: Mapped[str | None] = mapped_column(String(100), nullable=True)
    family_members_json: Mapped[list] = mapped_column(
        JSON, nullable=False, default=list
    )
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False)
    updated_at: Mapped[str] = mapped_column(String(64), nullable=False)
