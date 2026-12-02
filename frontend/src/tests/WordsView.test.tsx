import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { nextWordCard, rateWordCard, saveWordCard } from "../api/wordCards";
import { setLanguage } from "../i18n";
import { SaveWordOffer } from "../SaveWordOffer";
import { WordsView } from "../WordsView";

vi.mock("../api/wordCards", () => ({
  nextWordCard: vi.fn(), rateWordCard: vi.fn(), saveWordCard: vi.fn(), listWordCards: vi.fn(),
}));

const card = {
  id: "card", lemma_sr: "raditi", translation_ru: "работать", translation_en: "to work",
  example_sr: "💬 Radim.", example_highlight: { start: 2, end: 7 }, source_text: "Я работаю.", source_language: "ru" as const,
  paused: false, revision: 0, due_at: "2026-12-01T12:00:00Z",
};
const summary = { total: 1, new: 1, due: 0, limit: 20, remaining: 20, resets_at: "2026-12-02T00:00:00Z", next_due_at: null };

beforeEach(() => {
  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
  }
});
afterEach(() => { cleanup(); vi.resetAllMocks(); setLanguage("ru"); });

it.each([
  ["ru", "Показать перевод", "работать", "Не вспомнил", "cyrillic", "радити", "Радим"],
  ["en", "Show translation", "to work", "Forgot", "latin", "raditi", "Radim"],
] as const)("prompts in %s and reveals the Serbian answer before rating", async (language, reveal, prompt, again, alphabet, answer, example) => {
  setLanguage(language);
  vi.mocked(nextWordCard).mockResolvedValueOnce({ summary, card, intervals_seconds: { again: 60, hard: 330, good: 600, easy: 86400 } })
    .mockResolvedValue({ summary: { ...summary, remaining: 19, new: 0 }, card: null, intervals_seconds: {} });
  vi.mocked(rateWordCard).mockResolvedValue({ next_due_at: "2026-12-01T12:01:00Z" });
  render(<WordsView alphabet={alphabet} onClose={vi.fn()} onSummary={vi.fn()} />);
  await screen.findByRole("heading", { name: prompt });
  expect(screen.getByRole("heading", { name: prompt })).toHaveAttribute("lang", language);
  expect(screen.getByRole("progressbar", { name: language === "en" ? "Reviews left today" : "Осталось повторений сегодня" })).toHaveAttribute("value", "20");
  expect(screen.getByRole("button", { name: language === "en" ? "Word collection" : "Картотека слов" })).toBeEnabled();
  expect(screen.queryByText(answer)).not.toBeInTheDocument();
  expect(screen.queryByText(example)).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: new RegExp(again) })).not.toBeInTheDocument();
  const footer = within(screen.getByRole("dialog").querySelector("footer")!);
  fireEvent.click(footer.getByRole("button", { name: reveal }));
  expect(screen.getByText(answer)).toHaveAttribute("lang", "sr");
  const highlighted = screen.getByText(example, { exact: true });
  expect(highlighted).toHaveClass("words-example-focus");
  expect(highlighted.parentElement).toHaveTextContent(`💬 ${example}.`);
  expect(screen.getByRole("heading", { name: prompt })).toBeVisible();
  expect(footer.queryByRole("button", { name: reveal })).not.toBeInTheDocument();
  fireEvent.click(footer.getByRole("button", { name: new RegExp(again) }));
  expect(rateWordCard).toHaveBeenCalledWith(card, "again", expect.any(String));
  await waitFor(() => expect(screen.getByText("19 / 20")).toBeInTheDocument());
  expect(screen.getByRole("progressbar")).toHaveAttribute("value", "19");
});

it("saves only after consent and confirms the result", async () => {
  const onSaved = vi.fn();
  vi.mocked(saveWordCard).mockResolvedValue({ card, created: true });
  render(<SaveWordOffer exerciseId="exercise" word="работаю" language="ru" ask onSaved={onSaved} />);
  fireEvent.click(screen.getByRole("button", { name: "Не сейчас" }));
  expect(saveWordCard).not.toHaveBeenCalled();
  expect(screen.queryByText("Добавить слово для запоминания?")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Добавить в слова" }));
  expect(await screen.findByRole("status")).toHaveTextContent("Добавлено в слова");
  expect(onSaved).toHaveBeenCalledWith(true);
});
