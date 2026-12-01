from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import AwareDatetime, BaseModel, ConfigDict, Field, field_validator

RatingName = Literal["again", "hard", "good", "easy"]


class WordCardContent(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    lemma_sr: str = Field(min_length=1, max_length=120)
    translation_ru: str = Field(min_length=1, max_length=200)
    translation_en: str = Field(min_length=1, max_length=200)

    @field_validator("lemma_sr")
    @classmethod
    def validate_ekavica(cls, word: str) -> str:
        from app.services.serbian_standard import is_ekavian_candidate
        from app.services.serbian_text import has_unexpected_letter_script, serbian_latin

        if not is_ekavian_candidate(word) or has_unexpected_letter_script(word) or not any(c.isalpha() for c in word):
            raise ValueError("Expected Serbian Ekavica")
        return serbian_latin(word)


class SaveWordCard(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    exercise_id: UUID
    word: str = Field(min_length=1, max_length=120)
    language: Literal["ru", "en"]


class ExampleHighlight(BaseModel):
    start: int = Field(ge=0)
    end: int = Field(gt=0)


class WordCardView(WordCardContent):
    model_config = ConfigDict(from_attributes=True)

    id: str
    example_sr: str
    example_highlight: ExampleHighlight | None = None
    source_exercise_id: str | None
    source_text: str
    source_language: Literal["ru", "en"]
    paused: bool
    revision: int
    due_at: AwareDatetime


class SavedWordCard(BaseModel):
    card: WordCardView
    created: bool


class WordCardPage(BaseModel):
    cards: list[WordCardView]
    has_more: bool


class WordCardSummary(BaseModel):
    total: int
    new: int
    due: int
    limit: int
    remaining: int
    resets_at: datetime
    next_due_at: datetime | None


class NextWordCard(BaseModel):
    summary: WordCardSummary
    card: WordCardView | None = None
    intervals_seconds: dict[RatingName, int] = Field(default_factory=dict)


class RateWordCard(BaseModel):
    model_config = ConfigDict(extra="forbid")

    request_id: UUID
    revision: int = Field(ge=0)
    rating: RatingName


class WordCardRatingResult(BaseModel):
    next_due_at: datetime


class UpdateWordCard(BaseModel):
    model_config = ConfigDict(extra="forbid")

    paused: bool
