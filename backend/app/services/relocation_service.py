"""Persistence and business logic for the one relocation plan per user."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..models import RelocationPlan
from ..schemas.relocation import RelocationPlanCreate, RelocationPlanUpdate
from .checklist_service import create_default_items


class PlanNotFoundError(Exception):
    """Raised when the authenticated user has no saved relocation plan."""


class PlanAlreadyExistsError(Exception):
    """Raised when creating a second plan for a user."""


class RelocationService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def get_plan(self, user_id: int) -> RelocationPlan:
        plan = self.db.execute(
            select(RelocationPlan).where(RelocationPlan.user_id == user_id)
        ).scalar_one_or_none()
        if plan is None:
            raise PlanNotFoundError("Relocation plan not found")
        return plan

    def create_plan(self, user_id: int, payload: RelocationPlanCreate) -> RelocationPlan:
        plan = RelocationPlan(user_id=user_id, **payload.model_dump())
        self.db.add(plan)
        try:
            self.db.commit()
        except IntegrityError as exc:
            self.db.rollback()
            raise PlanAlreadyExistsError(
                "A relocation plan already exists for this user"
            ) from exc
        self.db.refresh(plan)
        create_default_items(self.db, plan.id)
        return plan

    def update_plan(self, user_id: int, payload: RelocationPlanUpdate) -> RelocationPlan:
        plan = self.get_plan(user_id)
        updates = payload.model_dump(exclude_unset=True)
        for field, value in updates.items():
            setattr(plan, field, value)
        if updates:
            self.db.commit()
            self.db.refresh(plan)
        return plan

    def delete_plan(self, user_id: int) -> None:
        plan = self.get_plan(user_id)
        self.db.delete(plan)
        self.db.commit()
