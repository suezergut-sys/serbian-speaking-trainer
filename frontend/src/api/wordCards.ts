import { requestJson } from "./training";
import type { InterfaceLanguage } from "../i18n";

export type Rating = "again" | "hard" | "good" | "easy";
export type WordCard = {
  id: string;
  lemma_sr: string;
  translation_ru: string;
  translation_en: string;
  example_sr: string;
  example_highlight?: { start: number; end: number } | null;
  source_exercise_id?: string | null;
  source_text: string;
  source_language: InterfaceLanguage;
  paused: boolean;
  revision: number;
  due_at: string;
};

export type WordSummary = {
  total: number;
  new: number;
  due: number;
  limit: number;
  remaining: number;
  resets_at: string;
  next_due_at: string | null;
};

type NextCard = { summary: WordSummary; card: WordCard | null; intervals_seconds: Partial<Record<Rating, number>> };
type CardPage = { cards: WordCard[]; has_more: boolean };
const root = "/api/word-cards";

function json(method: string, data: object): RequestInit {
  return { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) };
}

export const fetchWordSummary = (signal?: AbortSignal) => requestJson<WordSummary>(root + "/summary", { signal });
export const nextWordCard = (signal?: AbortSignal) => requestJson<NextCard>(root + "/next", { signal });
export const listWordCards = (query: string, offset: number, signal?: AbortSignal) =>
  requestJson<CardPage>(root + "?" + new URLSearchParams({ q: query, offset: String(offset) }), { signal });
export const saveWordCard = (exercise_id: string, word: string, language: InterfaceLanguage) =>
  requestJson<{ card: WordCard; created: boolean }>(root, json("POST", { exercise_id, word, language }));
export const rateWordCard = (card: WordCard, rating: Rating, request_id: string) =>
  requestJson<{ next_due_at: string }>(root + "/" + card.id + "/reviews", json("POST", { revision: card.revision, rating, request_id }));
export const pauseWordCard = (id: string, paused: boolean) =>
  requestJson<void>(root + "/" + id, json("PATCH", { paused }));
export const removeWordCard = (id: string) => requestJson<void>(root + "/" + id, { method: "DELETE" });
