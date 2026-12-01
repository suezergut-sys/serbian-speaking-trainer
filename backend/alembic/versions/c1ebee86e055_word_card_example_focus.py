"""Save the example fragment that originated each word card."""

import sqlalchemy as sa
from alembic import op

revision = "c1ebee86e055"
down_revision = "89c77f0ee731"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("word_cards", sa.Column("example_focus_sr", sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column("word_cards", "example_focus_sr")
