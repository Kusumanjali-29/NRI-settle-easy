from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.models import Resource
from app.schemas.resource import ResourceOut
from app.utils.dependencies import get_db

router = APIRouter(
    prefix="/resources",
    tags=["resources"],
)


@router.get("", response_model=list[ResourceOut])
def list_resources(
    category: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Resource)
    if category:
        query = query.filter(Resource.category == category)
    return query.order_by(Resource.category, Resource.id).all()
