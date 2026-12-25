"""REST endpoints for the authenticated user's single relocation plan."""

from fastapi import APIRouter, Depends, HTTPException, status

from ....models import User
from ....schemas.relocation import (
    RelocationPlan,
    RelocationPlanCreate,
    RelocationPlanUpdate,
)
from ....services.relocation_service import (
    PlanAlreadyExistsError,
    PlanNotFoundError,
    RelocationService,
)
from ....utils.dependencies import get_current_user, get_relocation_service

router = APIRouter(prefix="/relocation/plans", tags=["relocation"])


def _not_found(exc: PlanNotFoundError) -> HTTPException:
    return HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc))


@router.post(
    "",
    response_model=RelocationPlan,
    status_code=status.HTTP_201_CREATED,
    summary="Create the current user's relocation plan",
)
def create_plan(
    payload: RelocationPlanCreate,
    current_user: User = Depends(get_current_user),
    service: RelocationService = Depends(get_relocation_service),
) -> RelocationPlan:
    try:
        plan = service.create_plan(current_user.id, payload)
    except PlanAlreadyExistsError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, detail=str(exc)
        ) from exc
    return RelocationPlan.model_validate(plan)


@router.get(
    "",
    response_model=RelocationPlan,
    summary="Get the current user's relocation plan",
)
def get_plan(
    current_user: User = Depends(get_current_user),
    service: RelocationService = Depends(get_relocation_service),
) -> RelocationPlan:
    try:
        plan = service.get_plan(current_user.id)
    except PlanNotFoundError as exc:
        raise _not_found(exc) from exc
    return RelocationPlan.model_validate(plan)


@router.put(
    "",
    response_model=RelocationPlan,
    summary="Update the current user's relocation plan",
)
def update_plan(
    payload: RelocationPlanUpdate,
    current_user: User = Depends(get_current_user),
    service: RelocationService = Depends(get_relocation_service),
) -> RelocationPlan:
    try:
        plan = service.update_plan(current_user.id, payload)
    except PlanNotFoundError as exc:
        raise _not_found(exc) from exc
    return RelocationPlan.model_validate(plan)


@router.delete(
    "",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete the current user's relocation plan",
)
def delete_plan(
    current_user: User = Depends(get_current_user),
    service: RelocationService = Depends(get_relocation_service),
) -> None:
    try:
        service.delete_plan(current_user.id)
    except PlanNotFoundError as exc:
        raise _not_found(exc) from exc
