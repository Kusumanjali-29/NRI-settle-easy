"""Load sample data. Run from the backend folder:  python -m app.seed_resources"""

import json
from pathlib import Path

from .database.connection import get_session_factory
from .models import Property, Resource

DATA_DIR = Path(__file__).parent / "seed_data"


def seed(model, filename, keys):
    rows = json.loads((DATA_DIR / filename).read_text(encoding="utf-8"))
    for number, row in enumerate(rows, 1):
        for field, value in row.items():
            if isinstance(value, str) and not value.strip():
                raise ValueError(f"{filename} entry {number}: '{field}' is empty")
    added = 0
    with get_session_factory()() as db:
        for row in rows:
            if not db.query(model).filter_by(**{k: row[k] for k in keys}).first():
                db.add(model(**row))
                db.flush()
                added += 1
        db.commit()
    print(f"{model.__tablename__}: added {added}, skipped {len(rows) - added}")


if __name__ == "__main__":
    seed(Resource, "resources.json", ("category", "title"))
    seed(Property, "properties.json", ("title", "city", "locality"))
