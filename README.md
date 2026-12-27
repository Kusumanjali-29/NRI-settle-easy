# NRI Settle Easy

NRI Settle Easy helps non-resident Indians plan a move to India. The React app supports registration and login and has local directories for housing, education and transportation. Relocation plans, checklists and shared resources are available through the API. Their frontend integration is pending.

## MVP architecture

Vite builds the React frontend with Node.js 24. Uvicorn runs FastAPI on Python 3.12 and serves the built site and API together. SQLAlchemy connects to PostgreSQL 16, and Alembic manages the schema.

| Table | Purpose |
| --- | --- |
| `users` | Accounts with unique email addresses and hashed passwords |
| `relocation_plans` | Up to one plan per user, enforced by a unique `user_id` |
| `checklist_items` | Tasks linked to a plan by `relocation_plan_id`. New plans start with eight tasks |
| `resources` | Public reference links, unique by category and title |

Deleting a user cascades to their plan and its tasks. Resources are independent.

## Run locally with Docker Compose

**Live Docker startup has not yet been verified.** Use a running Docker Engine with Compose v2 or Docker Desktop with Linux containers. Leave host ports 8000 and 5432 free.

From the repository root, create the root `.env` if it does not already exist.

```sh
cp -n .env.example .env
```

Set `SECRET_KEY` in that file to a long random value. Replace the example value before starting. Compose supplies the database URL, so no `backend/.env` is needed.

```sh
docker compose config -q
docker compose up --build -d
docker compose ps
```

Compose waits for PostgreSQL to become healthy, applies migrations, seeds [the five resources](backend/app/seed_data/resources.json) and starts Uvicorn. Wait for the app to become healthy. If startup fails, run `docker compose logs app postgres`.

| Service | Local URL |
| --- | --- |
| Website | [http://localhost:8000/](http://localhost:8000/) |
| Interactive API docs | [http://localhost:8000/docs](http://localhost:8000/docs) |
| Public resources API | [http://localhost:8000/api/v1/resources](http://localhost:8000/api/v1/resources) |
| Health check | [http://localhost:8000/health](http://localhost:8000/health) |

The seed loader inserts missing category and title pairs. It leaves existing rows unchanged, so older databases may still contain placeholders.

## Shut down

Run `docker compose stop` to stop the containers temporarily or `docker compose down` to remove the containers and network. Both preserve the PostgreSQL volume.
