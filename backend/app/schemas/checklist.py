from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ChecklistItemCreate(BaseModel):
    relocation_plan_id: int = Field(gt=0)
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = None
    category: str = Field(min_length=1, max_length=100)
    due_date: Optional[date] = None


class ChecklistItemUpdate(BaseModel):
    title: Optional[str] = Field(
        default=None, min_length=1, max_length=255
    )
    description: Optional[str] = None
    category: Optional[str] = Field(
        default=None, min_length=1, max_length=100
    )
    is_completed: Optional[bool] = None
    due_date: Optional[date] = None


class ChecklistItemResponse(BaseModel):
    id: int
    relocation_plan_id: int
    title: str
    description: Optional[str] = None
    category: str
    is_completed: bool
    due_date: Optional[date] = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)