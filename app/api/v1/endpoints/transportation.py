from typing import List, Optional

from fastapi import APIRouter, Query

from app.schemas.transportation import (
    AirportInfo,
    CitiesResponse,
    TransportationRecord,
    TransportGuidance,
)
from app.services import transportation_service

router = APIRouter()


@router.get("/records", response_model=List[TransportationRecord])
def list_transportation_records(
    city: Optional[str] = Query(default=None, description="Filter by city name (e.g., Bengaluru, Delhi)"),
    locality: Optional[str] = Query(default=None, description="Filter by locality/area name (e.g., Indiranagar)"),
):
    """Retrieve complete transportation info (airports, railways, public transport, nearby transit)."""
    return transportation_service.get_transportation_records(city=city, locality=locality)


@router.get("/airports", response_model=List[AirportInfo])
def list_airports(
    city: Optional[str] = Query(default=None, description="Filter airports by city"),
    locality: Optional[str] = Query(default=None, description="Filter airports by locality"),
):
    """Retrieve airport connectivity information."""
    return transportation_service.get_airports(city=city, locality=locality)


@router.get("/cities", response_model=CitiesResponse)
def list_supported_cities():
    """Retrieve list of cities with transportation data."""
    cities = transportation_service.get_cities()
    return CitiesResponse(cities=cities, total=len(cities))


@router.get("/guidance", response_model=List[TransportGuidance])
def list_transport_guidance(
    city: Optional[str] = Query(default=None, description="Include city-specific guidance along with general tips"),
    category: Optional[str] = Query(default=None, description="Filter by category (e.g., airport_transfer, daily_commute, documents)"),
):
    """Return transport-related guidance and tips."""
    return transportation_service.get_guidance(city=city, category=category)
