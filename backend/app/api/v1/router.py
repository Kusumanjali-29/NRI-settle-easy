"""Aggregator for version 1 API routers."""

from fastapi import APIRouter

from .endpoints import (
    auth,
    relocation,
    checklist,
    resources,
)

api_router = APIRouter(prefix="/api/v1")

api_router.include_router(auth.router)
api_router.include_router(relocation.router)
api_router.include_router(checklist.router)
api_router.include_router(resources.router)
