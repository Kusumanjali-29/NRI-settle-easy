"""FastAPI application entry point.

Run locally with:
    uvicorn app.main:app --reload --app-dir backend

The API lives under /api/v1. When the React app has been built into dist/,
this server also serves it at / with SPA fallback; otherwise / returns a
short status payload pointing to the docs and build instructions.
"""

from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, RedirectResponse, Response

from .api.v1.router import api_router
from .database.init_db import init_db

REPO_ROOT = Path(__file__).resolve().parents[2]
DIST_DIR = REPO_ROOT / "dist"


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(title="NRI Settle Easy API", version="0.1.0", lifespan=lifespan)
app.include_router(api_router)


@app.get("/health", tags=["health"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
@app.get("/{full_path:path}", include_in_schema=False)
def serve_root(full_path: str = "") -> Response:
    """Serve the built React frontend, or guidance when it hasn't been built."""
    if full_path.startswith("api/"):
        raise HTTPException(status_code=404, detail="Not found")

    index = DIST_DIR / "index.html"
    if index.is_file():
        if full_path == "favicon.ico" and (DIST_DIR / "favicon.svg").is_file():
            return RedirectResponse(url="/favicon.svg")
        if full_path:
            dist_root = DIST_DIR.resolve()
            candidate = (dist_root / full_path).resolve()
            if candidate.is_relative_to(dist_root) and candidate.is_file():
                return FileResponse(candidate)
        return FileResponse(index)

    return {
        "name": "NRI Settle Easy API",
        "docs": "/docs",
        "health": "/health",
        "plans": "/api/v1/relocation/plans",
        "frontend": "Run 'npm install && npm run build' to serve the React app at /.",
    }
