from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ResourceOut(BaseModel):
    id: int
    category: str
    title: str
    description: str
    source_url: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
