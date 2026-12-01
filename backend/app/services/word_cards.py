import hashlib
import json
from datetime import datetime, time, timedelta, timezone
from unicodedata import normalize

from fsrs import Card, Rating, Scheduler
from pydantic import ValidationError
from sqlalchemy.orm import Session

from app.models import User
from app.models.word_cards import WordCard, WordCardReview
from app.repositories import ExerciseRepository, UserRepository
from app.repositories.word_cards import WordCardRepository
from app.schemas.word_cards import (
    ExampleHighlight, NextWordCard, RateWordCard, SaveWordCard, SavedWordCard, WordCardContent,
    WordCardPage, WordCardSummary, WordCardView,
)
from app.services.ai_adapter import AIServiceError, StructuredAIProvider
from app.services.hint_alignment import WORD, aligned_word_hints, words
from app.services.serbian_standard import is_ekavian_candidate
from app.services.serbian_text import normalized_serbian_words, serbian_latin
from app.services.source_versions import exercise_versions, source_matches_language
from app.services.word_hints import all_word_hints


class WordCardNotFound(Exception):
    pass


class WordCardConflict(Exception):
    pass


class WordCardLimit(Exception):
    pass


class WordCardUnavailable(Exception):
    pass


SCHEDULER = Scheduler(enable_fuzzing=False)
RATINGS = {"again": Rating.Again, "hard": Rating.Hard, "good": Rating.Good, "easy": Rating.Easy}
PAGE_SIZE = 50


def utc(date: datetime) -> datetime:
    return date.replace(tzinfo=timezone.utc) if date.tzinfo is None else date.astimezone(timezone.utc)


def identity(*values: str) -> str:
    return hashlib.sha256(json.dumps(values, ensure_ascii=False).encode()).hexdigest()


def folded(value: str) -> str:
    return " ".join(normalize("NFC", value).casefold().split())


def example_highlight(example: str, fragment: str) -> ExampleHighlight | None:
    target = words(serbian_latin(fragment))
    if not target:
        return None
    matches = list(WORD.finditer(example))
    tokens = [serbian_latin(match.group()).casefold() for match in matches]
    for index in range(len(tokens) - len(target) + 1):
        if tokens[index:index + len(target)] == target:
            return ExampleHighlight(start=matches[index].start(), end=matches[index + len(target) - 1].end())
    return None


def card_view(card: WordCard, recovered_focus: str | None = None) -> WordCardView:
    return WordCardView(
        id=card.id, lemma_sr=card.lemma_sr, translation_ru=card.translation_ru,
        translation_en=card.translation_en, example_sr=card.example_sr,
        example_highlight=example_highlight(card.example_sr, card.example_focus_sr or recovered_focus or card.lemma_sr),
        source_exercise_id=card.source_exercise_id, source_text=card.source_text, source_language=card.source_language,
        paused=card.paused, revision=card.revision, due_at=utc(card.due_at),
    )


class WordCards:
    def __init__(self, db: Session, user: User) -> None:
        self.db = db
        self.user_id = user.id
        self.user = user
        self.cards = WordCardRepository(db, user.id)
        self.users = UserRepository(db)
        self.exercises = ExerciseRepository(db, user.id)

    def lock(self) -> None:
        user = self.users.lock(self.user_id)
        if user is None:
            raise WordCardNotFound
        self.user = user

    def save(self, request: SaveWordCard, ai: StructuredAIProvider) -> SavedWordCard:
        exercise_id = str(request.exercise_id)
        exercise = self.exercises.get_owned(exercise_id)
        if exercise is None:
            raise WordCardNotFound
        meta = exercise.target_hints_json
        canonical = meta.get("canonical_sr") or next(iter(meta.get("intended_sr_variants", [])), "")
        versions = exercise_versions(exercise)
        if versions is not None:
            source = getattr(versions, request.language)
            hints = [hint.model_dump() for hint in getattr(versions, f"hints_{request.language}")]
        elif source_matches_language(exercise.source_ru, request.language):
            source = exercise.source_ru
            hints = aligned_word_hints(source, canonical, meta.get("word_hints", []))
        else:
            raise WordCardNotFound
        hint = next((item for item in hints if words(item["word_ru"]) == words(request.word)), None)
        if hint is None:
            raise WordCardNotFound
        origin = identity(exercise_id, normalized_serbian_words(hint["translation_sr"]))
        existing = self.cards.from_origin(origin)
        if existing is not None:
            return SavedWordCard(card=card_view(existing), created=False)
        if not canonical or not is_ekavian_candidate(canonical):
            raise WordCardUnavailable
        # Release the connection and any auth sync write before the provider call.
        self.db.commit()
        try:
            result = ai.prepare_word_card(source=source, language=request.language,
                                          hint=hint["word_ru"], fragment=hint["translation_sr"], example=canonical)
            content = WordCardContent.model_validate(result)
        except (AIServiceError, ValidationError) as exc:
            raise WordCardUnavailable from exc
        if not source_matches_language(content.translation_ru, "ru") or not source_matches_language(content.translation_en, "en"):
            raise WordCardUnavailable

        key = identity(normalized_serbian_words(content.lemma_sr),
                       folded(content.translation_ru), folded(content.translation_en))
        self.lock()
        if self.exercises.get_owned(exercise_id) is None:
            raise WordCardNotFound
        existing = self.cards.from_origin(origin) or self.cards.from_identity(key)
        if existing is not None:
            return SavedWordCard(card=card_view(existing), created=False)
        now = datetime.now(timezone.utc)
        card = WordCard(
            user_id=self.user_id, identity=key, origin=origin, **content.model_dump(),
            example_sr=canonical, example_focus_sr=hint["translation_sr"],
            source_exercise_id=exercise_id, source_text=source, source_language=request.language,
            search_text=folded(" ".join(content.model_dump().values())),
            schedule=Card(due=now).to_dict(), due_at=now, created_at=now,
        )
        self.cards.add(card)
        result = SavedWordCard(card=card_view(card), created=True)
        self.db.commit()
        return result

    def page(self, query: str, offset: int) -> WordCardPage:
        forms = {folded(query), folded(serbian_latin(query))} - {""}
        cards = self.cards.page(forms, offset, PAGE_SIZE + 1)
        return WordCardPage(cards=[card_view(card) for card in cards[:PAGE_SIZE]], has_more=len(cards) > PAGE_SIZE)

    def usage(self, now: datetime) -> tuple[int, int, datetime]:
        start = datetime.combine(now.date(), time.min, tzinfo=timezone.utc)
        end = start + timedelta(days=1)
        # The native client already grants permanent Premium on authenticated accounts.
        limit = 100 if self.user.access_tier == "premium" or self.user.role == "admin" else 20
        return limit, max(0, limit - self.cards.used(start, end)), end

    def summary(self, now: datetime) -> WordCardSummary:
        limit, remaining, end = self.usage(now)
        total, new, due, next_due = self.cards.counts(now)
        return WordCardSummary(total=total, new=new, due=due, limit=limit, remaining=remaining,
                               resets_at=end, next_due_at=utc(next_due) if next_due else None)

    def recover_example_focus(self, card: WordCard) -> str | None:
        if card.example_focus_sr is not None or not card.source_exercise_id:
            return None
        exercise = self.exercises.get_owned(card.source_exercise_id)
        if exercise is None:
            return None
        meta = exercise.target_hints_json
        hints = all_word_hints(exercise.source_ru, meta.get("word_hints", []), card.example_sr, meta.get("source_versions"))
        # The origin hash identifies the original hinted form without guessing a stem.
        return next((
            hint["translation_sr"] for hint in hints
            if identity(exercise.id, normalized_serbian_words(hint["translation_sr"])) == card.origin
        ), None)

    def next(self, now: datetime) -> NextWordCard:
        summary = self.summary(now)
        card = self.cards.next(now) if summary.remaining else None
        if card is None:
            return NextWordCard(summary=summary)
        intervals = {}
        for name, rating in RATINGS.items():
            scheduled, _ = SCHEDULER.review_card(Card.from_dict(card.schedule), rating, now)
            intervals[name] = int((scheduled.due - now).total_seconds())
        return NextWordCard(summary=summary, card=card_view(card, self.recover_example_focus(card)), intervals_seconds=intervals)

    def rate(self, card_id: str, request: RateWordCard, now: datetime | None = None) -> datetime:
        self.lock()
        now = now or datetime.now(timezone.utc)
        request_id = str(request.request_id)
        rating = RATINGS[request.rating]
        receipt = self.cards.receipt(request_id)
        if receipt is not None:
            if (receipt.card_id, receipt.revision, receipt.rating) != (card_id, request.revision, rating.value):
                raise WordCardConflict
            return utc(receipt.next_due_at)
        card = self.cards.get(card_id)
        if card is None:
            raise WordCardNotFound
        if card.paused or card.revision != request.revision or utc(card.due_at) > now:
            raise WordCardConflict
        if not self.usage(now)[1]:
            raise WordCardLimit
        updated, _ = SCHEDULER.review_card(Card.from_dict(card.schedule), rating, now)
        card.schedule = updated.to_dict()
        card.due_at = updated.due
        card.revision += 1
        self.cards.add(WordCardReview(user_id=self.user_id, request_id=request_id, card_id=card_id,
                                     revision=request.revision, rating=rating.value,
                                     reviewed_at=now, next_due_at=updated.due))
        self.db.commit()
        return updated.due

    def change(self, card_id: str, *, paused: bool | None = None) -> None:
        self.lock()
        card = self.cards.get(card_id)
        if card is None:
            raise WordCardNotFound
        if paused is None:
            self.cards.delete(card)
        else:
            card.paused = paused
        self.db.commit()
