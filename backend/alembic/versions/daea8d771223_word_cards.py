"""Add an opt-in vocabulary deck and its review history."""

import sqlalchemy as sa
from alembic import op

revision = "daea8d771223"
down_revision = "f0e065fafe11"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "word_cards",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("user_id", sa.String(36), sa.ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
        sa.Column("identity", sa.String(64), nullable=False),
        sa.Column("origin", sa.String(64), nullable=False),
        sa.Column("lemma_sr", sa.String(120), nullable=False),
        sa.Column("translation_ru", sa.String(200), nullable=False),
        sa.Column("translation_en", sa.String(200), nullable=False),
        sa.Column("example_sr", sa.Text(), nullable=False),
        sa.Column("source_exercise_id", sa.String(36), sa.ForeignKey("exercises.id", ondelete="SET NULL")),
        sa.Column("source_text", sa.Text(), nullable=False),
        sa.Column("source_language", sa.String(2), nullable=False),
        sa.Column("search_text", sa.Text(), nullable=False),
        sa.Column("schedule", sa.JSON(), nullable=False),
        sa.Column("due_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("revision", sa.Integer(), nullable=False),
        sa.Column("paused", sa.Boolean(), nullable=False),
        sa.UniqueConstraint("user_id", "identity", name="uq_word_cards_identity"),
    )
    op.create_index("ix_word_cards_queue", "word_cards", ["user_id", "paused", "due_at"])
    op.create_index("ix_word_cards_origin", "word_cards", ["user_id", "origin"])
    op.create_table(
        "word_card_reviews",
        sa.Column("user_id", sa.String(36), sa.ForeignKey("users.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("request_id", sa.String(36), primary_key=True),
        sa.Column("card_id", sa.String(36), sa.ForeignKey("word_cards.id", ondelete="SET NULL")),
        sa.Column("revision", sa.Integer(), nullable=False),
        sa.Column("rating", sa.Integer(), nullable=False),
        sa.Column("reviewed_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("next_due_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_word_card_reviews_usage", "word_card_reviews", ["user_id", "reviewed_at"])


def downgrade() -> None:
    op.drop_table("word_card_reviews")
    op.drop_table("word_cards")
