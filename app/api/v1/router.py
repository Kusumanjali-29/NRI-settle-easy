from fastapi import APIRouter
from app.api.v1.endpoints import auth, transportation

api_router = APIRouter()
api_router.include_router(
    auth.router,
)
api_router.include_router(
    transportation.router,
    prefix="/transportation",
    tags=["Transportation"],
)
