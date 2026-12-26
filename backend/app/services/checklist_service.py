from sqlalchemy.orm import Session

from app.models.checklist import ChecklistItem
from app.models.relocation import RelocationPlan
from app.schemas.checklist import (
    ChecklistItemCreate,
    ChecklistItemUpdate,
)

DEFAULT_ITEMS = [
    ("Check passport and important documents", "documentation"),
    ("Collect and scan important records", "documentation"),
    ("Plan temporary accommodation", "housing"),
    ("Decide rental or purchase for long-term stay", "housing"),
    ("Open or update an NRI bank account", "banking"),
    ("Review school options for your children", "education"),
    ("Check local transport options for daily travel", "transportation"),
    ("Update address and contact details after arrival", "documentation"),
]


def create_default_items(db: Session, plan_id: int) -> list[ChecklistItem]:
    items = [
        ChecklistItem(
            relocation_plan_id=plan_id,
            title=title,
            category=category,
            is_completed=False,
        )
        for title, category in DEFAULT_ITEMS
    ]
    db.add_all(items)
    db.commit()
    for item in items:
        db.refresh(item)
    return items


def get_owned_plan(
    db: Session,
    plan_id: int,
    user_id: int,
):
    return (
        db.query(RelocationPlan)
        .filter(
            RelocationPlan.id == plan_id,
            RelocationPlan.user_id == user_id,
        )
        .first()
    )


def create_item(
    db: Session,
    data: ChecklistItemCreate,
    user_id: int,
):
    plan = get_owned_plan(
        db, data.relocation_plan_id, user_id
    )
    if plan is None:
        return None

    item = ChecklistItem(**data.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def list_items(
    db: Session,
    plan_id: int,
    user_id: int,
):
    if get_owned_plan(db, plan_id, user_id) is None:
        return None

    return (
        db.query(ChecklistItem)
        .filter(ChecklistItem.relocation_plan_id == plan_id)
        .order_by(ChecklistItem.id)
        .all()
    )


def get_item(
    db: Session,
    item_id: int,
    user_id: int,
):
    return (
        db.query(ChecklistItem)
        .join(
            RelocationPlan,
            ChecklistItem.relocation_plan_id == RelocationPlan.id,
        )
        .filter(
            ChecklistItem.id == item_id,
            RelocationPlan.user_id == user_id,
        )
        .first()
    )


def update_item(
    db: Session,
    item_id: int,
    data: ChecklistItemUpdate,
    user_id: int,
):
    item = get_item(db, item_id, user_id)
    if item is None:
        return None

    changes = data.model_dump(exclude_unset=True)
    for field in ("title", "category", "is_completed"):
        if field in changes and changes[field] is None:
            raise ValueError(f"{field} cannot be null")

    for field, value in changes.items():
        setattr(item, field, value)

    db.commit()
    db.refresh(item)
    return item


def delete_item(
    db: Session,
    item_id: int,
    user_id: int,
):
    item = get_item(db, item_id, user_id)
    if item is None:
        return False

    db.delete(item)
    db.commit()
    return True


def get_progress(
    db: Session,
    plan_id: int,
    user_id: int,
):
    items = list_items(db, plan_id, user_id)
    if items is None:
        return None

    total = len(items)
    completed = sum(1 for item in items if item.is_completed)

    return {
        "total": total,
        "completed": completed,
        "pending": total - completed,
        "percentage": round(completed * 100 / total, 2)
        if total else 0,
    }