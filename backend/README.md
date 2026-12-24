# NRI Settle Easy — Relocation Plans API

FastAPI service for storing a user's relocation plans, dates, preferences, and family information.

## Run

```bash
pip install -r requirements-dev.txt
uvicorn app.main:app --reload --app-dir backend
```

Interactive docs: http://127.0.0.1:8000/docs

## Tests

```bash
cd backend && python -m pytest -q
```

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/relocation/plans` | Create a plan (201) |
| GET | `/api/v1/relocation/plans` | List plans (optional `user_id` query) |
| GET | `/api/v1/relocation/plans/{id}` | Get one plan (optional `user_id` query) |
| PUT | `/api/v1/relocation/plans/{id}` | Update a plan (partial updates supported) |
| DELETE | `/api/v1/relocation/plans/{id}` | Delete a plan (204) |

Data is persisted in SQLite at `backend/data/relocation.db`; override the location with the `NRI_DB_PATH` environment variable. `GET`/`PUT`/`DELETE` by id accept an optional `user_id` query parameter to scope operations to a single user (returns 404 on mismatch).
