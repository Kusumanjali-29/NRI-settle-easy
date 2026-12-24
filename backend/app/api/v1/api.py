"""Aggregator for version 1 API routers."""

from fastapi import APIRouter

from .endpoints import relocation

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(relocation.router)
