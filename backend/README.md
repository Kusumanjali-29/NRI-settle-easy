# NRI Settle Easy — Relocation Plans API

FastAPI service for storing a user's relocation plans, dates, preferences, and family information.

## Setup & run

```bash
pip install -r requirements.txt
cp .env.example .env        # optional: override DATABASE_URL
alembic upgrade head        # optional: run migrations (the app also creates tables on startup)
uvicorn app.main:app --reload --app-dir backend
```

Interactive docs: http://127.0.0.1:8000/docs

## Tests

```bash
cd backend && python -m pytest -q
```

## Structure

```
app/
├── core/          config.py (DATABASE_URL), security.py (ownership check)
├── database/      base.py, connection.py (SQLAlchemy engine/session), init_db.py
├── models/        relocation.py (SQLAlchemy table)
├── schemas/       relocation.py (Pydantic request/response models)
├── api/v1/        router.py, endpoints/relocation.py
├── services/      relocation_service.py (CRUD logic)
├── utils/         dependencies.py (get_db, get_relocation_service)
└── main.py        FastAPI app + root/frontend serving
alembic/           migrations
tests/             test_relocation.py
```

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/relocation/plans` | Create a plan (201) |
| GET | `/api/v1/relocation/plans` | List plans (optional `user_id` query) |
| GET | `/api/v1/relocation/plans/{id}` | Get one plan (optional `user_id` query) |
| PUT | `/api/v1/relocation/plans/{id}` | Update a plan (partial updates supported) |
| DELETE | `/api/v1/relocation/plans/{id}` | Delete a plan (204) |

Data is stored in SQLite via SQLAlchemy at `backend/data/relocation.db` by default; override with `DATABASE_URL` in `backend/.env`. `GET`/`PUT`/`DELETE` by id accept an optional `user_id` query parameter to scope operations to a single user (returns 404 on mismatch).
