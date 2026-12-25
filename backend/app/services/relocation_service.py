"""Persistence and business logic for relocation plans.

Uses SQLite from the standard library so the service runs without an external
database. Set ``NRI_DB_PATH`` to point at a different database file (useful in
tests or deployments).
"""

from __future__ import annotations

import json
import os
import sqlite3
from datetime import date, datetime, timezone
from pathlib import Path

from ..schemas.relocation import (
    RelocationPlan,
    RelocationPlanCreate,
    RelocationPlanUpdate,
)

DEFAULT_DB_PATH = Path(
    os.getenv(
        "NRI_DB_PATH",
        Path(__file__).resolve().parents[2] / "data" / "relocation.db",
    )
)

_COLUMNS = (
    "user_id",
    "title",
    "relocation_preference",
    "planned_date",
    "date_flexible",
    "target_arrival_date",
    "origin_country",
    "destination_city",
    "destination_state",
    "family_members_json",
    "notes",
)


class PlanNotFoundError(Exception):
    """Raised when a plan does not exist or does not belong to the caller."""


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


class RelocationService:
    def __init__(self, db_path: str | Path = DEFAULT_DB_PATH) -> None:
        self.db_path = Path(db_path)
        self._init_db()

    def _connect(self) -> sqlite3.Connection:
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS relocation_plans (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id TEXT NOT NULL,
                    title TEXT,
                    relocation_preference TEXT NOT NULL,
                    planned_date TEXT NOT NULL,
                    date_flexible INTEGER NOT NULL DEFAULT 0,
                    target_arrival_date TEXT,
                    origin_country TEXT,
                    destination_city TEXT,
                    destination_state TEXT,
                    family_members_json TEXT NOT NULL DEFAULT '[]',
                    notes TEXT,
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_relocation_plans_user_id "
                "ON relocation_plans (user_id)"
            )

    @staticmethod
    def _row_to_plan(row: sqlite3.Row) -> RelocationPlan:
        data = dict(row)
        data["family_members"] = json.loads(data.pop("family_members_json"))
        data["date_flexible"] = bool(data["date_flexible"])
        return RelocationPlan.model_validate(data)

    @staticmethod
    def _serialize_members(members: list[dict]) -> str:
        # Callers pass model_dump(mode="json") output, already JSON-serializable.
        return json.dumps(members)

    def create_plan(self, payload: RelocationPlanCreate) -> RelocationPlan:
        now = _utc_now()
        values = payload.model_dump(mode="json")
        members_json = self._serialize_members(values.pop("family_members"))
        with self._connect() as conn:
            cursor = conn.execute(
                """
                INSERT INTO relocation_plans
                    (user_id, title, relocation_preference, planned_date,
                     date_flexible, target_arrival_date, origin_country,
                     destination_city, destination_state, family_members_json,
                     notes, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    values["user_id"],
                    values["title"],
                    values["relocation_preference"],
                    values["planned_date"],
                    int(values["date_flexible"]),
                    values["target_arrival_date"],
                    values["origin_country"],
                    values["destination_city"],
                    values["destination_state"],
                    members_json,
                    values["notes"],
                    now,
                    now,
                ),
            )
            plan_id = cursor.lastrowid
            row = conn.execute(
                "SELECT * FROM relocation_plans WHERE id = ?", (plan_id,)
            ).fetchone()
        return self._row_to_plan(row)

    def list_plans(self, user_id: str | None = None) -> list[RelocationPlan]:
        with self._connect() as conn:
            if user_id is not None:
                rows = conn.execute(
                    "SELECT * FROM relocation_plans WHERE user_id = ? "
                    "ORDER BY created_at DESC, id DESC",
                    (user_id,),
                ).fetchall()
            else:
                rows = conn.execute(
                    "SELECT * FROM relocation_plans ORDER BY created_at DESC, id DESC"
                ).fetchall()
        return [self._row_to_plan(row) for row in rows]

    def get_plan(self, plan_id: int, user_id: str | None = None) -> RelocationPlan:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT * FROM relocation_plans WHERE id = ?", (plan_id,)
            ).fetchone()
        if row is None or (user_id is not None and row["user_id"] != user_id):
            raise PlanNotFoundError(f"Relocation plan {plan_id} not found")
        return self._row_to_plan(row)

    def update_plan(
        self,
        plan_id: int,
        payload: RelocationPlanUpdate,
        user_id: str | None = None,
    ) -> RelocationPlan:
        existing = self.get_plan(plan_id, user_id=user_id)
        updates = payload.model_dump(exclude_unset=True, mode="json")
        if not updates:
            return existing

        effective_planned = date.fromisoformat(
            updates.get("planned_date", existing.planned_date.isoformat())
        )
        effective_arrival_raw = updates.get(
            "target_arrival_date",
            existing.target_arrival_date.isoformat()
            if existing.target_arrival_date
            else None,
        )
        if effective_arrival_raw is not None:
            effective_arrival = date.fromisoformat(effective_arrival_raw)
            if effective_arrival < effective_planned:
                raise ValueError(
                    "target_arrival_date must be on or after planned_date"
                )

        allowed = set(_COLUMNS) - {"user_id"}
        if "family_members" in updates:
            updates["family_members_json"] = self._serialize_members(
                updates.pop("family_members") or []
            )
        if "date_flexible" in updates:
            updates["date_flexible"] = int(updates["date_flexible"])

        assignments = [f"{column} = ?" for column in updates if column in allowed]
        params = [updates[column] for column in updates if column in allowed]
        assignments.append("updated_at = ?")
        params.extend([_utc_now(), plan_id])

        with self._connect() as conn:
            conn.execute(
                f"UPDATE relocation_plans SET {', '.join(assignments)} WHERE id = ?",
                params,
            )
        return self.get_plan(plan_id, user_id=user_id)

    def delete_plan(self, plan_id: int, user_id: str | None = None) -> None:
        with self._connect() as conn:
            if user_id is not None:
                cursor = conn.execute(
                    "DELETE FROM relocation_plans WHERE id = ? AND user_id = ?",
                    (plan_id, user_id),
                )
            else:
                cursor = conn.execute(
                    "DELETE FROM relocation_plans WHERE id = ?", (plan_id,)
                )
        if cursor.rowcount == 0:
            raise PlanNotFoundError(f"Relocation plan {plan_id} not found")


_service: RelocationService | None = None


def get_relocation_service() -> RelocationService:
    """FastAPI dependency; overridable in tests."""
    global _service
    if _service is None:
        _service = RelocationService()
    return _service
