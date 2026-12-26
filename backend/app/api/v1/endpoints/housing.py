from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db
from app.services.housing_service import (
    get_localities as fetch_localities,
    get_properties,
    get_housing_services as fetch_housing_services
)
from app.schemas.housing import (
    PropertyListResponse,
    LocalityListResponse,
    HousingResourceListResponse
)


router = APIRouter(
    prefix="/housing",
    tags=["Housing"]
)


@router.get("/localities", response_model=LocalityListResponse)
def read_localities(db: Session = Depends(get_db)):
    data = fetch_localities(db)

    return {
        "message": "Available cities and localities",
        "data": data
    }


@router.get("/rentals", response_model=PropertyListResponse)
def read_rentals(
    city: str | None = None,
    locality: str | None = None,
    bedrooms: int | None = Query(default=None, ge=1),
    db: Session = Depends(get_db)
):
    data = get_properties(
        db=db,
        listing_type="rent",
        city=city,
        locality=locality,
        bedrooms=bedrooms
    )

    return {
        "message": "Rental properties",
        "data": data
    }


@router.get("/purchases", response_model=PropertyListResponse)
def read_purchases(
    city: str | None = None,
    locality: str | None = None,
    bedrooms: int | None = Query(default=None, ge=1),
    db: Session = Depends(get_db)
):
    data = get_properties(
        db=db,
        listing_type="sale",
        city=city,
        locality=locality,
        bedrooms=bedrooms
    )

    return {
        "message": "Properties available for purchase",
        "data": data
    }


@router.get("/services", response_model=HousingResourceListResponse)
def read_housing_services(db: Session = Depends(get_db)):
    data = fetch_housing_services(db)

    return {
        "message": "NRI housing and home setup services",
        "data": data
    }