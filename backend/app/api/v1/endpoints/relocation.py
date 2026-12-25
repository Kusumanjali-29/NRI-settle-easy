"""REST endpoints for relocation plans."""

from fastapi import APIRouter, Depends, HTTPException, Query, status

from ....schemas.relocation import (
    RelocationPlan,
    RelocationPlanCreate,
    RelocationPlanUpdate,
)
from ....services.relocation_service import PlanNotFoundError, RelocationService
from ....utils.dependencies import get_relocation_service

router = APIRouter(prefix="/relocation/plans", tags=["relocation"])


def _not_found(exc: PlanNotFoundError) -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc))


@router.post(
    "",
    response_model=RelocationPlan,
    status_code=status.HTTP_201_CREATED,
    summary="Create a relocation plan",
)
def create_plan(
    payload: RelocationPlanCreate,
    service: RelocationService = Depends(get_relocation_service),
) -> RelocationPlan:
    return service.create_plan(payload)


@router.get(
    "",
    response_model=list[RelocationPlan],
    summary="Get a user's saved relocation plans",
)
def list_plans(
    user_id: str | None = Query(default=None, description="Filter to one user"),
    service: RelocationService = Depends(get_relocation_service),
) -> list[RelocationPlan]:
    return service.list_plans(user_id=user_id)


@router.get(
    "/{plan_id}",
    response_model=RelocationPlan,
    summary="Get a particular relocation plan",
)
def get_plan(
    plan_id: int,
    user_id: str | None = Query(default=None, description="Verify plan ownership"),
    service: RelocationService = Depends(get_relocation_service),
) -> RelocationPlan:
    try:
        return service.get_plan(plan_id, user_id=user_id)
    except PlanNotFoundError as exc:
        raise _not_found(exc) from exc


@router.put(
    "/{plan_id}",
    response_model=RelocationPlan,
    summary="Update an existing relocation plan",
)
def update_plan(
    plan_id: int,
    payload: RelocationPlanUpdate,
    user_id: str | None = Query(default=None, description="Verify plan ownership"),
    service: RelocationService = Depends(get_relocation_service),
) -> RelocationPlan:
    try:
        return service.update_plan(plan_id, payload, user_id=user_id)
    except PlanNotFoundError as exc:
        raise _not_found(exc) from exc
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail=str(exc)
        ) from exc


@router.delete(
    "/{plan_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a relocation plan",
)
def delete_plan(
    plan_id: int,
    user_id: str | None = Query(default=None, description="Verify plan ownership"),
    service: RelocationService = Depends(get_relocation_service),
) -> None:
    try:
        service.delete_plan(plan_id, user_id=user_id)
    except PlanNotFoundError as exc:
        raise _not_found(exc) from exc
