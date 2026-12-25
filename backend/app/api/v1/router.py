"""Aggregator for version 1 API routers."""

from app.api.v1.endpoints import checklist


from fastapi import APIRouter

from .endpoints import auth, relocation, checklist

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(auth.router)
api_router.include_router(relocation.router)


api_router.include_router(checklist.router)