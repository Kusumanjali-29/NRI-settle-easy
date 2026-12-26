from typing import List, Optional
from pydantic import BaseModel, Field


class AirportInfo(BaseModel):
    code: str = Field(..., examples=["DEL"])
    name: str
    city: str
    locality: Optional[str] = None
    distance_from_center_km: float
    connectivity_options: List[str] = Field(default_factory=list)
    notes: Optional[str] = None


class RailwayInfo(BaseModel):
    station_code: str = Field(..., examples=["NDLS"])
    name: str
    city: str
    locality: Optional[str] = None
    major_connections: List[str] = Field(default_factory=list)
    metro_connected: bool = False


class PublicTransportInfo(BaseModel):
    mode: str = Field(..., examples=["Metro", "City Bus", "Auto/Cab"])
    operator: Optional[str] = None
    coverage: str
    fare_range_inr: Optional[str] = None
    recommended_apps: List[str] = Field(default_factory=list)


class NearbyTransitOption(BaseModel):
    type: str = Field(..., examples=["Metro Station", "Bus Stop", "Cab Stand"])
    name: str
    locality: str
    distance_km: float
    estimated_time_min: Optional[int] = None


class TransportationRecord(BaseModel):
    city: str
    locality: Optional[str] = None
    airports: List[AirportInfo] = Field(default_factory=list)
    railways: List[RailwayInfo] = Field(default_factory=list)
    public_transport: List[PublicTransportInfo] = Field(default_factory=list)
    nearby_transit: List[NearbyTransitOption] = Field(default_factory=list)


class TransportGuidance(BaseModel):
    city: Optional[str] = None
    category: str = Field(..., examples=["airport_transfer", "daily_commute", "documents"])
    title: str
    tips: List[str] = Field(default_factory=list)


class CitiesResponse(BaseModel):
    cities: List[str]
    total: int
