"""Request/response models for relocation plans."""

from datetime import date, datetime
from enum import Enum

from pydantic import BaseModel, ConfigDict, Field, model_validator


class RelocationPreference(str, Enum):
    """Who is relocating, as selected by the user."""

    INDIVIDUAL = "individual"
    WITH_SPOUSE = "with_spouse"
    WITH_CHILDREN = "with_children"
    FAMILY = "family"


class FamilyRelationship(str, Enum):
    SPOUSE = "spouse"
    CHILD = "child"
    PARENT = "parent"
    OTHER = "other"


class FamilyMember(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=1, max_length=120)
    relationship: FamilyRelationship
    age: int | None = Field(default=None, ge=0, le=120)
    notes: str | None = Field(default=None, max_length=500)


class RelocationPlanBase(BaseModel):
    model_config = ConfigDict(extra="forbid")

    user_id: str = Field(min_length=1, max_length=100)
    title: str | None = Field(default=None, max_length=150)
    relocation_preference: RelocationPreference
    planned_date: date
    date_flexible: bool = False
    target_arrival_date: date | None = None
    origin_country: str | None = Field(default=None, max_length=100)
    destination_city: str | None = Field(default=None, max_length=100)
    destination_state: str | None = Field(default=None, max_length=100)
    family_members: list[FamilyMember] = Field(default_factory=list)
    notes: str | None = Field(default=None, max_length=2000)

    @model_validator(mode="after")
    def validate_dates(self) -> "RelocationPlanBase":
        if (
            self.target_arrival_date is not None
            and self.target_arrival_date < self.planned_date
        ):
            raise ValueError("target_arrival_date must be on or after planned_date")
        return self


class RelocationPlanCreate(RelocationPlanBase):
    """Payload for POST /api/v1/relocation/plans."""


class RelocationPlanUpdate(BaseModel):
    """Payload for PUT /api/v1/relocation/plans/{id}.

    All fields are optional so callers can update a single date, a family
    member list, or the entire plan. ``user_id`` is intentionally omitted:
    ownership of a plan cannot be transferred through an update.
    """

    model_config = ConfigDict(extra="forbid")

    title: str | None = Field(default=None, max_length=150)
    relocation_preference: RelocationPreference | None = None
    planned_date: date | None = None
    date_flexible: bool | None = None
    target_arrival_date: date | None = None
    origin_country: str | None = Field(default=None, max_length=100)
    destination_city: str | None = Field(default=None, max_length=100)
    destination_state: str | None = Field(default=None, max_length=100)
    family_members: list[FamilyMember] | None = None
    notes: str | None = Field(default=None, max_length=2000)

    @model_validator(mode="after")
    def validate_dates(self) -> "RelocationPlanUpdate":
        if (
            self.planned_date is not None
            and self.target_arrival_date is not None
            and self.target_arrival_date < self.planned_date
        ):
            raise ValueError("target_arrival_date must be on or after planned_date")
        return self


class RelocationPlan(RelocationPlanBase):
    """A persisted relocation plan returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime
