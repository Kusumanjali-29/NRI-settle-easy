"""Load the five info page rows. Run from backend/:  python -m app.seed_resources"""

import json
from pathlib import Path

from .database.connection import get_session_factory
from .models import Resource

DATA_DIR = Path(__file__).parent / "seed_data"


def seed_resources():
    rows = json.loads((DATA_DIR / "resources.json").read_text(encoding="utf-8"))
    added = 0
    with get_session_factory()() as db:
        for row in rows:
            if not db.query(Resource).filter_by(category=row["category"], title=row["title"]).first():
                db.add(Resource(**row))
                db.flush()
                added += 1
        db.commit()
    print(f"resources: added {added}, skipped {len(rows) - added}")


if __name__ == "__main__":
    seed_resources()
