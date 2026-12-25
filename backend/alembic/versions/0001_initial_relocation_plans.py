"""Initial relocation_plans table.

Revision ID: 0001_initial
Revises:
Create Date: 2026-12-25
"""

from collections.abc import Sequence

from alembic import op
import sqlalchemy as sa

revision: str = "0001_initial"
down_revision: str | None = None
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "relocation_plans",
        sa.Column("id", sa.Integer(), autoincrement=True, nullable=False),
        sa.Column("user_id", sa.String(length=100), nullable=False),
        sa.Column("title", sa.String(length=150), nullable=True),
        sa.Column("relocation_preference", sa.String(length=30), nullable=False),
        sa.Column("planned_date", sa.Date(), nullable=False),
        sa.Column("date_flexible", sa.Boolean(), nullable=False),
        sa.Column("target_arrival_date", sa.Date(), nullable=True),
        sa.Column("origin_country", sa.String(length=100), nullable=True),
        sa.Column("destination_city", sa.String(length=100), nullable=True),
        sa.Column("destination_state", sa.String(length=100), nullable=True),
        sa.Column("family_members_json", sa.JSON(), nullable=False),
        sa.Column("notes", sa.Text(), nullable=True),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.Column("updated_at", sa.String(length=64), nullable=False),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_relocation_plans_user_id", "relocation_plans", ["user_id"], unique=False
    )


def downgrade() -> None:
    op.drop_index("ix_relocation_plans_user_id", table_name="relocation_plans")
    op.drop_table("relocation_plans")
