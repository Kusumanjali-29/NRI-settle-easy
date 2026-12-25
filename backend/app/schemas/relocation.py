"""Request/response models for a user's single relocation plan."""

from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class RelocationPlanBase(BaseModel):
    model_config = ConfigDict(extra="forbid")

    move_date: date
    family_size: int = Field(ge=1, le=20)
    origin_country: str | None = Field(default=None, max_length=100)
    destination_city: str | None = Field(default=None, max_length=100)
    destination_state: str | None = Field(default=None, max_length=100)
    notes: str | None = Field(default=None, max_length=2000)


class RelocationPlanCreate(RelocationPlanBase):
    """Payload for POST /api/v1/relocation/plans."""


class RelocationPlanUpdate(BaseModel):
    """Payload for PUT /api/v1/relocation/plans (partial update supported).

    ``user_id`` is never accepted: the owner comes from the access token.
    """

    model_config = ConfigDict(extra="forbid")

    move_date: date | None = None
    family_size: int | None = Field(default=None, ge=1, le=20)
    origin_country: str | None = Field(default=None, max_length=100)
    destination_city: str | None = Field(default=None, max_length=100)
    destination_state: str | None = Field(default=None, max_length=100)
    notes: str | None = Field(default=None, max_length=2000)


class RelocationPlan(RelocationPlanBase):
    """A persisted relocation plan returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
