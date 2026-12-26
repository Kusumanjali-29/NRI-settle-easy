from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db
from app.services.education_service import (
    get_education_resources,
    get_education_guidance
)
from app.schemas.education import EducationResourceListResponse


router = APIRouter(
    prefix="/education",
    tags=["Education"]
)


@router.get("/schools", response_model=EducationResourceListResponse)
def read_schools(db: Session = Depends(get_db)):
    data = get_education_resources(db)

    return {
        "message": "Schools and education information",
        "data": data
    }


@router.get("/guidance", response_model=EducationResourceListResponse)
def read_education_guidance(db: Session = Depends(get_db)):
    data = get_education_guidance(db)

    return {
        "message": "Admission information and education guidance",
        "data": data
    }