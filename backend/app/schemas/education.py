from pydantic import BaseModel, ConfigDict


class EducationResourceResponse(BaseModel):
    id: int
    category: str
    title: str
    description: str
    source_url: str

    model_config = ConfigDict(from_attributes=True)


class EducationResourceListResponse(BaseModel):
    message: str
    data: list[EducationResourceResponse]