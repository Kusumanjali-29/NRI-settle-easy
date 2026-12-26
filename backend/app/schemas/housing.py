from pydantic import BaseModel, ConfigDict
from typing import Optional


class PropertyResponse(BaseModel):
    id: int
    title: str
    city: str
    locality: str
    listing_type: str
    price: float
    bedrooms: Optional[int] = None
    description: str
    source_url: str

    model_config = ConfigDict(from_attributes=True)


class PropertyListResponse(BaseModel):
    message: str
    data: list[PropertyResponse]


class LocalityResponse(BaseModel):
    city: str
    locality: str


class LocalityListResponse(BaseModel):
    message: str
    data: list[LocalityResponse]


class HousingResourceResponse(BaseModel):
    id: int
    category: str
    title: str
    description: str
    source_url: str

    model_config = ConfigDict(from_attributes=True)


class HousingResourceListResponse(BaseModel):
    message: str
    data: list[HousingResourceResponse]