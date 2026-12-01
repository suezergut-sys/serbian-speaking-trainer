"""Remember dismissal of the word cards announcement."""

import sqlalchemy as sa
from alembic import op

revision = "89c77f0ee731"
down_revision = "daea8d771223"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("users", sa.Column("word_cards_announcement_dismissed", sa.Boolean(), nullable=False, server_default=sa.false()))


def downgrade() -> None:
    op.drop_column("users", "word_cards_announcement_dismissed")
