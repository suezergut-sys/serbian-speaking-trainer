from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Index, Integer, JSON, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base
from app.models.entities import new_id


class WordCard(Base):
    __tablename__ = "word_cards"
    __table_args__ = (
        UniqueConstraint("user_id", "identity", name="uq_word_cards_identity"),
        Index("ix_word_cards_queue", "user_id", "paused", "due_at"),
        Index("ix_word_cards_origin", "user_id", "origin"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_id)
    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    identity: Mapped[str] = mapped_column(String(64))
    origin: Mapped[str] = mapped_column(String(64))
    lemma_sr: Mapped[str] = mapped_column(String(120))
    translation_ru: Mapped[str] = mapped_column(String(200))
    translation_en: Mapped[str] = mapped_column(String(200))
    example_sr: Mapped[str] = mapped_column(Text)
    example_focus_sr: Mapped[str | None] = mapped_column(Text)
    source_exercise_id: Mapped[str | None] = mapped_column(ForeignKey("exercises.id", ondelete="SET NULL"))
    source_text: Mapped[str] = mapped_column(Text)
    source_language: Mapped[str] = mapped_column(String(2))
    search_text: Mapped[str] = mapped_column(Text)
    schedule: Mapped[dict] = mapped_column(JSON)
    due_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    revision: Mapped[int] = mapped_column(Integer, default=0)
    paused: Mapped[bool] = mapped_column(Boolean, default=False)


class WordCardReview(Base):
    __tablename__ = "word_card_reviews"
    __table_args__ = (Index("ix_word_card_reviews_usage", "user_id", "reviewed_at"),)

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    request_id: Mapped[str] = mapped_column(String(36), primary_key=True)
    card_id: Mapped[str | None] = mapped_column(ForeignKey("word_cards.id", ondelete="SET NULL"))
    revision: Mapped[int] = mapped_column(Integer)
    rating: Mapped[int] = mapped_column(Integer)
    reviewed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    next_due_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
