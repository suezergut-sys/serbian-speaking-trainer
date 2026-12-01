from datetime import datetime

from sqlalchemy import case, func, or_, select
from sqlalchemy.orm import Session

from app.models.word_cards import WordCard, WordCardReview


class WordCardRepository:
    def __init__(self, db: Session, user_id: str) -> None:
        self.db = db
        self.user_id = user_id
        self.cards = select(WordCard).where(WordCard.user_id == user_id)

    def get(self, card_id: str) -> WordCard | None:
        return self.db.scalar(self.cards.where(WordCard.id == card_id))

    def from_origin(self, origin: str) -> WordCard | None:
        return self.db.scalar(self.cards.where(WordCard.origin == origin))

    def from_identity(self, identity: str) -> WordCard | None:
        return self.db.scalar(self.cards.where(WordCard.identity == identity))

    def page(self, queries: set[str], offset: int, limit: int) -> list[WordCard]:
        statement = self.cards
        if queries:
            statement = statement.where(or_(*(WordCard.search_text.contains(query, autoescape=True) for query in sorted(queries))))
        return list(self.db.scalars(statement.order_by(WordCard.created_at.desc(), WordCard.id).offset(offset).limit(limit)))

    def next(self, now: datetime) -> WordCard | None:
        return self.db.scalar(self.cards.where(WordCard.paused.is_(False), WordCard.due_at <= now)
            .order_by(WordCard.revision == 0, WordCard.due_at, WordCard.id).limit(1))

    def counts(self, now: datetime) -> tuple[int, int, int, datetime | None]:
        active = WordCard.paused.is_(False)
        return tuple(self.db.execute(select(
            func.count(),
            func.count(case((active & (WordCard.revision == 0), 1))),
            func.count(case((active & (WordCard.revision > 0) & (WordCard.due_at <= now), 1))),
            func.min(case((active & (WordCard.due_at > now), WordCard.due_at))),
        ).select_from(WordCard).where(WordCard.user_id == self.user_id)).one())

    def used(self, start: datetime, end: datetime) -> int:
        return self.db.scalar(select(func.count()).select_from(WordCardReview).where(
            WordCardReview.user_id == self.user_id,
            WordCardReview.reviewed_at >= start, WordCardReview.reviewed_at < end,
        )) or 0

    def receipt(self, request_id: str) -> WordCardReview | None:
        return self.db.get(WordCardReview, (self.user_id, request_id))

    def add(self, item: WordCard | WordCardReview) -> None:
        self.db.add(item)
        self.db.flush()

    def delete(self, card: WordCard) -> None:
        self.db.delete(card)
        self.db.flush()
