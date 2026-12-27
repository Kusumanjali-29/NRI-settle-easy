from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    Date,
    DateTime,
    ForeignKey,
    func,
    false,
)

from app.database.base import Base


class ChecklistItem(Base):
    __tablename__ = "checklist_items"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    relocation_plan_id = Column(
        Integer,
        ForeignKey("relocation_plans.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    title = Column(
        String(255),
        nullable=False
    )

    description = Column(
        Text,
        nullable=True
    )

    category = Column(
        String(100),
        nullable=False
    )

    is_completed = Column(
        Boolean,
        nullable=False,
        default=False,
        server_default=false()
    )

    due_date = Column(
        Date,
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )