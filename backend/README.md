# NRI Settle Easy — Relocation Plans API

FastAPI service for a user's single relocation plan, backed by **PostgreSQL** with SQLAlchemy and Alembic. Every plan endpoint requires a logged-in user; the owner comes from the JWT access token, never from query parameters or request bodies.

## Run locally

```bash
docker compose up -d postgres   # from the repository root
pip install -r backend/requirements.txt
cd backend
cp .env.example .env            # set SECRET_KEY for anything beyond local dev
alembic upgrade head
python -m app.seed_resources
uvicorn app.main:app --reload --app-dir .
```

Interactive docs: http://127.0.0.1:8000/docs

## Tests

```bash
cd backend && python -m pytest -q
```

Tests use an in-memory SQLite database with the same SQLAlchemy models so they run without a PostgreSQL server; the application and migrations default to PostgreSQL via `DATABASE_URL`.

## Schema

- `users`: integer primary key, `full_name`, unique `email`, `phone`, `password_hash`, `created_at`.
- `relocation_plans`: integer primary key, `user_id` (`FOREIGN KEY -> users.id`, `UNIQUE`, `ON DELETE CASCADE` — one plan per user), `move_date`, `family_size`, optional `origin_country`, `destination_city`, `destination_state`, `notes`, `created_at`, `updated_at`.
- `checklist_items`: integer primary key, `relocation_plan_id` (`FOREIGN KEY -> relocation_plans.id`, `ON DELETE CASCADE`), `title`, `description`, `category`, `is_completed`, `due_date`, `created_at`, `updated_at`. Eight fixed items are created automatically when a plan is created.
- `resources`: integer primary key, `category` (`housing`, `education`, `transportation`, `banking`, `documentation`), `title`, `description`, `source_url`, `created_at`; unique on `(category, title)`. Loaded from `app/seed_data/resources.json` by `python -m app.seed_resources`.

### Field mapping from the old SQLite branch

| Old SQLite plan field | PostgreSQL design |
| --- | --- |
| `user_id` (free-form text) | integer `user_id` FK to `users.id`, from JWT |
| `planned_date` | `move_date` |
| `family_members` (JSON list) | `family_size` (integer) |
| many plans per user | one plan per user (`UNIQUE (user_id)`) |
| `title`, `relocation_preference`, `date_flexible`, `target_arrival_date` | dropped |
| `origin_country`, `destination_city`, `destination_state`, `notes` | carried over as optional columns |

> **Team reconciliation note:** the team's design specifies PostgreSQL, integer `user_id` linked to `users`, one plan per user, `move_date`, `family_size`, "and others", plus `database.py`, the `User` model, and authentication. This branch implements those confirmed parts; the optional location/notes columns and the `users`/JWT implementation are a starting point to reconcile with Pragati's auth module and the team's full column list before merging.

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Create a user account (201) |
| POST | `/api/v1/auth/login` | OAuth2 form login (`username` = email); returns a bearer token |
| GET | `/api/v1/auth/me` | Current authenticated user |
| POST | `/api/v1/relocation/plans` | Create the current user's plan (201, 409 if one exists) |
| GET | `/api/v1/relocation/plans` | Get the current user's plan (404 if none) |
| PUT | `/api/v1/relocation/plans` | Partially update the current user's plan |
| DELETE | `/api/v1/relocation/plans` | Delete the current user's plan (204) |
| GET | `/api/v1/checklist/plan/{plan_id}` | List the plan's checklist items |
| GET | `/api/v1/checklist/plan/{plan_id}/progress` | Checklist progress |
| PATCH | `/api/v1/checklist/{item_id}` | Update a checklist item |
| GET | `/api/v1/resources` | List info page resources (optional `?category=`) |

All `/api/v1/relocation/plans` endpoints require `Authorization: Bearer <token>`.
