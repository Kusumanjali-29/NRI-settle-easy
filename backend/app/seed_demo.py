"""Demo user, relocation plan and checklist. Run from backend/:  python -m app.seed_demo"""

from datetime import date

from .database.connection import get_session_factory
from .models import ChecklistItem, RelocationPlan, User
from .schemas.auth import UserRegister
from .services.auth_service import AuthService

EMAIL = "demo.user@example.com"

TASKS = [  # title, category, is_completed
    ("Check passport and OCI/visa validity", "documentation", True),
    ("Apply for PAN card", "documentation", False),
    ("Ask bank about NRI account changes", "banking", False),
    ("Shortlist schools", "education", False),
    ("Shortlist rental homes", "housing", True),
]


def main():
    with get_session_factory()() as db:
        user = db.query(User).filter_by(email=EMAIL).first()
        if user is None:
            # Uses the team's own registration code, so the password is hashed.
            AuthService(db).create_user(UserRegister(
                full_name="Demo User (sample)", email=EMAIL, password="Demo@123"))
            user = db.query(User).filter_by(email=EMAIL).one()

        plan = db.query(RelocationPlan).filter_by(user_id=user.id).first()
        if plan is None:
            plan = RelocationPlan(
                user_id=user.id, move_date=date(2027, 6, 1), family_size=3,
                origin_country="USA", destination_city="Hyderabad",
                destination_state="Telangana", notes="Sample data for testing")
            db.add(plan)
            db.flush()

        added = 0
        for title, category, done in TASKS:
            if not db.query(ChecklistItem).filter_by(
                    relocation_plan_id=plan.id, title=title).first():
                db.add(ChecklistItem(relocation_plan_id=plan.id, title=title,
                                     category=category, is_completed=done))
                added += 1
        db.commit()
    print(f"Demo plan ready; checklist items added: {added}")


if __name__ == "__main__":
    main()
