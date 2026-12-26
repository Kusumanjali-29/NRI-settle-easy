from sqlalchemy.orm import Session

from app.models import Resource


def get_education_resources(db: Session):
    """Retrieve education-related resources."""

    return (
        db.query(Resource)
        .filter(Resource.category == "education")
        .order_by(Resource.title)
        .all()
    )


def get_education_guidance(db: Session):
    """Retrieve education admission and guidance information."""

    return get_education_resources(db)