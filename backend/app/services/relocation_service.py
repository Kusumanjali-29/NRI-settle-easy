"""Business logic for relocation plans, backed by SQLAlchemy."""

from __future__ import annotations

from datetime import date, datetime, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from ..core.security import is_owner
from ..models.relocation import RelocationPlanModel
from ..schemas.relocation import (
    RelocationPlan,
    RelocationPlanBase,
    RelocationPlanCreate,
    RelocationPlanUpdate,
)


class PlanNotFoundError(Exception):
    """Raised when a plan does not exist or does not belong to the caller."""


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _parse_date(value: str | date | None) -> date | None:
    if value is None:
        return None
    return value if isinstance(value, date) else date.fromisoformat(value)


class RelocationService:
    def __init__(self, db: Session) -> None:
        self.db = db

    @staticmethod
    def _to_schema(model: RelocationPlanModel) -> RelocationPlan:
        data = {
            name: getattr(model, name)
            for name in RelocationPlanBase.model_fields
            if name != "family_members"
        }
        data["family_members"] = model.family_members_json or []
        data["id"] = model.id
        data["created_at"] = model.created_at
        data["updated_at"] = model.updated_at
        return RelocationPlan.model_validate(data)

    def create_plan(self, payload: RelocationPlanCreate) -> RelocationPlan:
        values = payload.model_dump(mode="json")
        values["family_members_json"] = values.pop("family_members")
        values["planned_date"] = _parse_date(values["planned_date"])
        values["target_arrival_date"] = _parse_date(values["target_arrival_date"])
        now = _utc_now()
        values["created_at"] = now
        values["updated_at"] = now

        model = RelocationPlanModel(**values)
        self.db.add(model)
        self.db.commit()
        self.db.refresh(model)
        return self._to_schema(model)

    def list_plans(self, user_id: str | None = None) -> list[RelocationPlan]:
        stmt = select(RelocationPlanModel)
        if user_id is not None:
            stmt = stmt.where(RelocationPlanModel.user_id == user_id)
        stmt = stmt.order_by(
            RelocationPlanModel.created_at.desc(), RelocationPlanModel.id.desc()
        )
        return [self._to_schema(row) for row in self.db.scalars(stmt).all()]

    def get_plan(self, plan_id: int, user_id: str | None = None) -> RelocationPlan:
        model = self.db.get(RelocationPlanModel, plan_id)
        if model is None or not is_owner(model.user_id, user_id):
            raise PlanNotFoundError(f"Relocation plan {plan_id} not found")
        return self._to_schema(model)

    def update_plan(
        self,
        plan_id: int,
        payload: RelocationPlanUpdate,
        user_id: str | None = None,
    ) -> RelocationPlan:
        model = self.db.get(RelocationPlanModel, plan_id)
        if model is None or not is_owner(model.user_id, user_id):
            raise PlanNotFoundError(f"Relocation plan {plan_id} not found")

        updates = payload.model_dump(exclude_unset=True, mode="json")
        if not updates:
            return self._to_schema(model)

        effective_planned = _parse_date(
            updates.get("planned_date", model.planned_date.isoformat())
        )
        effective_arrival = _parse_date(
            updates.get(
                "target_arrival_date",
                model.target_arrival_date.isoformat()
                if model.target_arrival_date
                else None,
            )
        )
        if effective_arrival is not None and effective_arrival < effective_planned:
            raise ValueError("target_arrival_date must be on or after planned_date")

        if "family_members" in updates:
            updates["family_members_json"] = updates.pop("family_members")
        if "planned_date" in updates:
            updates["planned_date"] = _parse_date(updates["planned_date"])
        if "target_arrival_date" in updates:
            updates["target_arrival_date"] = _parse_date(updates["target_arrival_date"])

        for field, value in updates.items():
            setattr(model, field, value)
        model.updated_at = _utc_now()
        self.db.commit()
        self.db.refresh(model)
        return self._to_schema(model)

    def delete_plan(self, plan_id: int, user_id: str | None = None) -> None:
        model = self.db.get(RelocationPlanModel, plan_id)
        if model is None or not is_owner(model.user_id, user_id):
            raise PlanNotFoundError(f"Relocation plan {plan_id} not found")
        self.db.delete(model)
        self.db.commit()
