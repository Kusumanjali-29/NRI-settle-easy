# NRI Settle Easy

NRI Settle Easy helps Non-Resident Indians plan a move to India. The frontend includes a dashboard and pages for housing, education and transportation. The research collection also covers banking and documentation.

## Run the frontend

Install Node.js with npm. To start from a fresh checkout, clone the repository and enter the project directory.

```sh
git clone https://github.com/Kusumanjali-29/NRI-settle-easy.git
cd NRI-settle-easy
```

From the repository root, install dependencies from the lockfile and start Vite. Open the local URL printed in the terminal.

```sh
npm ci
npm run dev
```

The remaining scripts in [package.json](package.json) are available from the same directory.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the code with Oxlint |
| `npm run build` | Create a production frontend build |
| `npm run preview` | Serve the built frontend locally after a build |

## Implementation status

- **Implemented** — React and JavaScript with Vite, local data helpers and browser storage for demo authentication. Use test credentials only.
- **Research handoff** — Five JSON files are staged for review. The frontend does not load them. The backend team still needs to approve their location and field mapping.
- **Planned integration** — Python/FastAPI, PostgreSQL, migrations and Docker Compose. This checkout has no backend runtime, database importer or container configuration.

## Repository layout

```text
NRI-settle-easy/
├── backend/app/seed_data/   Research JSON awaiting review
├── docs/research/           Verification report, URL audit and summary
├── public/                  Static frontend assets
├── src/
│   ├── assets/
│   ├── components/          Shared navigation and footer
│   ├── data/                Frontend data and helpers
│   ├── pages/               Home, authentication, dashboard and service pages
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Research data

The [verification report](docs/research/VERIFICATION_REPORT.md) describes the source workbooks, corrections and unresolved questions. The [summary](docs/research/summary.json) records the totals. The [URL audit](docs/research/link_audit.json) covers 122 original URLs and includes 15 housing reference rows excluded from the service counts below.

| Dataset | Records |
| --- | ---: |
| [Housing](backend/app/seed_data/housing.json) | 92 |
| [Education](backend/app/seed_data/education.json) | 30 |
| [Transportation](backend/app/seed_data/transportation.json) | 30 |
| [Banking](backend/app/seed_data/banking.json) | 15 |
| [Documentation](backend/app/seed_data/documentation.json) | 8 |
| **Total** | **175** |

**All 175 records have `review.publishable: false`.** Keep them out of public pages and API responses. The review dated 24 December 2026 lists 174 pending records and one hold, BluSmart (`TRN-029`). A retrieved URL alone does not establish that a claim is current or accurate.

Each file contains a JSON array. Preserve stable IDs, workbook provenance, original links, evidence and correction history during any future import. Housing estimates reference locality IDs through `details.locality_id`. Treat null values as unknown or withheld. The backend team must confirm the schema and review process before import.

## Docker Compose (provisional)

These commands are for a future integrated checkout. First confirm the Compose file, required environment variables, service names, published ports, database persistence and migration steps with the backend and Docker teams. Keep credentials out of version control.

Once Docker is running and configuration is available, run these commands from the directory containing the Compose file.

```sh
docker compose version
docker compose config --quiet
docker compose up --build -d
docker compose ps
```

Use the frontend host port shown by `docker compose ps`. Inspect logs with `docker compose logs -f` and stop the stack with `docker compose down`. These steps have not been tested against a project Compose configuration.
