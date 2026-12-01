from datetime import datetime, timedelta, timezone
from uuid import uuid4

import pytest
from fsrs import Card
from sqlalchemy import select

from app.api.dependencies import get_current_user
from app.main import app
from app.models import User, WordCard, WordCardReview
from app.schemas.word_cards import RateWordCard, WordCardContent
from app.services.ai_adapter import get_ai_provider
from app.services.auth_service import LEGACY_USER_ID
from app.services.word_cards import WordCardConflict, WordCardLimit, WordCards, example_highlight
from tests.test_english_word_hints import _exercise


def new_card(db, user_id, suffix, now):
    card = WordCard(
        user_id=user_id, identity=str(suffix), origin=str(suffix), lemma_sr="raditi",
        translation_ru="работать", translation_en="to work", example_sr="Radim.",
        source_text="Я работаю.", source_language="ru", search_text="raditi работать to work",
        schedule=Card(due=now).to_dict(), due_at=now, created_at=now,
    )
    db.add(card)
    db.flush()
    return card


def test_consent_creates_bilingual_card_once_and_only_for_owner(api_client, db_session, monkeypatch):
    exercise, phrase = _exercise(api_client, db_session, "bank-01")
    provider = app.dependency_overrides[get_ai_provider]()
    calls = []

    def prepare(**fields):
        calls.append(fields)
        return WordCardContent(lemma_sr="желети", translation_ru="хотеть", translation_en="to want")

    monkeypatch.setattr(provider, "prepare_word_card", prepare, raising=False)
    base = "/api/word-cards"
    assert api_client.post(f"/api/exercises/{exercise.id}/word-hints", json={"word": "хочу"}).status_code == 200
    assert api_client.get(base + "/summary").json()["total"] == 0
    assert not calls
    request = {"exercise_id": exercise.id, "language": "ru", "word": "хочу"}
    assert api_client.post(base, json={**request, "word": "произвольный ввод"}).status_code == 404
    first = api_client.post(base, json=request)
    assert first.status_code == 200, first.text
    assert first.json()["created"]
    card = first.json()["card"]
    assert card["lemma_sr"] == "želeti"
    assert card["example_sr"] == phrase.canonical_sr
    span = card["example_highlight"]
    assert card["example_sr"][span["start"]:span["end"]].casefold() == "želim"
    assert card["source_exercise_id"] == exercise.id
    assert card["translation_en"] == "to want"
    assert api_client.get(base, params={"q": "ХОТЕТЬ"}).json()["cards"] == [card]
    assert api_client.get(base, params={"q": "ЖЕЛЕТИ"}).json()["cards"] == [card]
    repeated = api_client.post(base, json={**request, "language": "en", "word": "want"})
    assert repeated.status_code == 200, repeated.text
    assert repeated.json() == {"created": False, "card": card}
    assert len(calls) == 1
    # An older card can recover the inflected form from the source hint.
    stored = db_session.get(WordCard, card["id"])
    stored.example_focus_sr = None
    db_session.commit()
    recovered = api_client.get(base + "/next").json()["card"]
    assert recovered["example_highlight"] == span
    assert len(calls) == 1
    # A new card keeps its highlighted form when its source is no longer linked.
    stored.example_focus_sr = "želim"
    stored.source_exercise_id = None
    db_session.commit()
    assert api_client.get(base + "/next").json()["card"]["example_highlight"] == span
    other = User(id=str(uuid4()), email="other@example.com", role="user", access_tier="premium")
    db_session.add(other)
    db_session.commit()
    app.dependency_overrides[get_current_user] = lambda: other
    assert api_client.get(base + "/summary").json()["limit"] == 100
    assert api_client.get(base).json()["cards"] == []
    assert api_client.post(base, json=request).status_code == 404
    assert api_client.delete(f'{base}/{card["id"]}').status_code == 404
    assert api_client.post(f'{base}/{card["id"]}/reviews',
                           json={"request_id": str(uuid4()), "rating": "good", "revision": 0}).status_code == 404


@pytest.mark.parametrize("example,focus,expected", [
    ("Mogu, pa mogu opet.", "go", None),
    ("💬 Желим да радим.", "želim", "Желим"),
    ("Odmah se vraćam kući.", "se vraćam", "se vraćam"),
])
def test_example_highlight_uses_complete_words_and_original_offsets(example, focus, expected):
    span = example_highlight(example, focus)
    assert (example[span.start:span.end] if span else None) == expected


def test_review_return_priority_replay_and_stale_write(db_session):
    now = datetime(2026, 12, 1, 12, tzinfo=timezone.utc)
    user = db_session.get(User, LEGACY_USER_ID)
    service = WordCards(db_session, user)
    first = new_card(db_session, user.id, 1, now)
    request = RateWordCard(request_id=uuid4(), rating="again", revision=0)
    options = service.next(now).intervals_seconds
    assert 0 < options["again"] < options["hard"] < options["good"] < options["easy"]
    due = service.rate(first.id, request, now)
    assert due == now + timedelta(seconds=options["again"])
    assert service.rate(first.id, request, now) == due
    assert service.summary(now).remaining == 19
    with pytest.raises(WordCardConflict):
        service.rate(first.id, request.model_copy(update={"request_id": uuid4()}), now)
    second = new_card(db_session, user.id, 2, now)
    assert service.next(now).card.id == second.id
    assert service.next(due).card.id == first.id
    service.change(first.id, paused=True)
    db_session.flush()
    assert service.next(due).card.id == second.id
    service.change(first.id)
    assert service.summary(due).remaining == 19
    db_session.expire_all()
    assert db_session.scalar(select(WordCardReview)).card_id is None


@pytest.mark.parametrize("tier,limit", [("free", 20), ("premium", 100)])
def test_daily_limit_counts_saved_ratings_and_resets(db_session, tier, limit):
    now = datetime(2026, 12, 1, 12, tzinfo=timezone.utc)
    user = db_session.get(User, LEGACY_USER_ID)
    user.access_tier = tier
    db_session.flush()
    service = WordCards(db_session, user)
    cards = [new_card(db_session, user.id, i, now) for i in range(limit + 1)]
    assert service.summary(now).new == limit + 1
    for card in cards[:-1]:
        previous = RateWordCard(request_id=uuid4(), rating="good", revision=0)
        service.rate(card.id, previous, now)
    assert service.next(now).card is None
    assert service.summary(now).remaining == 0
    service.rate(cards[-2].id, previous, now)
    request = RateWordCard(request_id=uuid4(), rating="easy", revision=0)
    with pytest.raises(WordCardLimit):
        service.rate(cards[-1].id, request, now)
    service.rate(cards[-1].id, request, service.summary(now).resets_at)
    assert service.summary(now + timedelta(days=1)).remaining == limit - 1


def test_rejects_ijekavian_word_card_output():
    with pytest.raises(ValueError, match="Ekavica"):
        WordCardContent(lemma_sr="млијеко", translation_ru="молоко", translation_en="milk")
