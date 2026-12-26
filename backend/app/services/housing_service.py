from sqlalchemy.orm import Session

from app.models import Property, Resource


def get_localities(db: Session):
    """Retrieve unique cities and localities."""
    results = (
        db.query(Property.city, Property.locality)
        .distinct()
        .order_by(Property.city, Property.locality)
        .all()
    )

    return [
        {"city": city, "locality": locality}
        for city, locality in results
    ]


def get_properties(
    db: Session,
    listing_type: str,
    city: str | None = None,
    locality: str | None = None,
    bedrooms: int | None = None
):
    """Retrieve properties with optional filters."""

    if listing_type not in ("rent", "sale"):
        raise ValueError("listing_type must be 'rent' or 'sale'")

    query = db.query(Property).filter(
        Property.listing_type == listing_type
    )

    if city:
        query = query.filter(Property.city == city)

    if locality:
        query = query.filter(Property.locality == locality)

    if bedrooms is not None:
        query = query.filter(Property.bedrooms == bedrooms)

    return query.all()


def get_housing_services(db: Session):
    """Retrieve housing-related resources."""

    return (
        db.query(Resource)
        .filter(Resource.category == "housing")
        .order_by(Resource.title)
        .all()
    )