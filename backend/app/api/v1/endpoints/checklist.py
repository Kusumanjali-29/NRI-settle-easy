from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session

# Match these imports with your existing relocation endpoints.
from app.database.session import get_db
from app.api.dependencies.auth import get_current_user

from app.schemas.checklist import (
    ChecklistItemCreate,
    ChecklistItemUpdate,
    ChecklistItemResponse,
)
from app.services import checklist_service

router = APIRouter(
    prefix="/checklist",
    tags=["Checklist"],
)


@router.post(
    "/",
    response_model=ChecklistItemResponse,
    status_code=201,
)
def create_checklist_item(
    data: ChecklistItemCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    item = checklist_service.create_item(
        db, data, current_user.id
    )
    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Relocation plan not found",
        )
    return item


@router.get(
    "/plan/{plan_id}",
    response_model=list[ChecklistItemResponse],
)
def list_checklist_items(
    plan_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    items = checklist_service.list_items(
        db, plan_id, current_user.id
    )
    if items is None:
        raise HTTPException(
            status_code=404,
            detail="Relocation plan not found",
        )
    return items


@router.get("/plan/{plan_id}/progress")
def get_checklist_progress(
    plan_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    progress = checklist_service.get_progress(
        db, plan_id, current_user.id
    )
    if progress is None:
        raise HTTPException(
            status_code=404,
            detail="Relocation plan not found",
        )
    return progress


@router.get(
    "/{item_id}",
    response_model=ChecklistItemResponse,
)
def get_checklist_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    item = checklist_service.get_item(
        db, item_id, current_user.id
    )
    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Checklist item not found",
        )
    return item


@router.patch(
    "/{item_id}",
    response_model=ChecklistItemResponse,
)
def update_checklist_item(
    item_id: int,
    data: ChecklistItemUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    try:
        item = checklist_service.update_item(
            db, item_id, data, current_user.id
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=422,
            detail=str(exc),
        ) from exc

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Checklist item not found",
        )
    return item


@router.delete("/{item_id}", status_code=204)
def delete_checklist_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    deleted = checklist_service.delete_item(
        db, item_id, current_user.id
    )
    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Checklist item not found",
        )
    return Response(status_code=204)