from datetime import datetime, timezone
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_user
from app.db import get_db
from app.models import User
from app.schemas.word_cards import (
    NextWordCard, RateWordCard, SaveWordCard, SavedWordCard, UpdateWordCard,
    WordCardPage, WordCardRatingResult, WordCardSummary,
)
from app.services.ai_adapter import StructuredAIProvider, get_ai_provider
from app.services.word_cards import WordCardConflict, WordCardLimit, WordCardNotFound, WordCardUnavailable, WordCards

router = APIRouter(prefix="/word-cards", tags=["word cards"])


def get_cards(db: Session = Depends(get_db), user: User = Depends(get_current_user)) -> WordCards:
    return WordCards(db, user)


@router.get("", response_model=WordCardPage)
def list_cards(q: str = Query("", max_length=120), offset: int = Query(0, ge=0),
               cards: WordCards = Depends(get_cards)) -> WordCardPage:
    return cards.page(q, offset)


@router.get("/summary", response_model=WordCardSummary)
def summary(cards: WordCards = Depends(get_cards)) -> WordCardSummary:
    return cards.summary(datetime.now(timezone.utc))


@router.get("/next", response_model=NextWordCard)
def next_card(cards: WordCards = Depends(get_cards)) -> NextWordCard:
    return cards.next(datetime.now(timezone.utc))


@router.post("", response_model=SavedWordCard)
def save_card(payload: SaveWordCard, cards: WordCards = Depends(get_cards),
              ai: StructuredAIProvider = Depends(get_ai_provider)) -> SavedWordCard:
    try:
        return cards.save(payload, ai)
    except WordCardNotFound:
        raise HTTPException(404, detail={"code": "word_hint_not_found"}) from None
    except WordCardUnavailable:
        raise HTTPException(503, detail={"code": "word_card_unavailable"}) from None


@router.post("/{card_id}/reviews", response_model=WordCardRatingResult)
def rate_card(card_id: UUID, payload: RateWordCard, cards: WordCards = Depends(get_cards)) -> WordCardRatingResult:
    try:
        return WordCardRatingResult(next_due_at=cards.rate(str(card_id), payload))
    except WordCardNotFound:
        raise HTTPException(404, detail={"code": "word_card_not_found"}) from None
    except WordCardConflict:
        raise HTTPException(409, detail={"code": "word_card_changed"}) from None
    except WordCardLimit:
        raise HTTPException(429, detail={"code": "word_card_limit"}) from None


@router.patch("/{card_id}", status_code=204)
def update_card(card_id: UUID, payload: UpdateWordCard, cards: WordCards = Depends(get_cards)) -> None:
    try:
        cards.change(str(card_id), paused=payload.paused)
    except WordCardNotFound:
        raise HTTPException(404, detail={"code": "word_card_not_found"}) from None


@router.delete("/{card_id}", status_code=204)
def delete_card(card_id: UUID, cards: WordCards = Depends(get_cards)) -> None:
    try:
        cards.change(str(card_id))
    except WordCardNotFound:
        raise HTTPException(404, detail={"code": "word_card_not_found"}) from None
