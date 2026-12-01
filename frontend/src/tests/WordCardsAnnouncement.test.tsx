import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { dismissWordCardsAnnouncement } from "../api/users";
import { setLanguage } from "../i18n";
import type { CurrentUser } from "../types/auth";
import { WordCardsAnnouncement } from "../WordCardsAnnouncement";

vi.mock("../api/users", () => ({ dismissWordCardsAnnouncement: vi.fn(async () => undefined) }));
const account: CurrentUser = {
  id: "learner-1", email: "learner@example.invalid", role: "user", access_tier: "free",
  display_name: null, avatar_url: null, registered_at: "2026-11-24T10:00:00Z",
  last_active_at: "2026-12-01T12:00:00Z", daily_usage: { used: 0, limit: 20, remaining: 20, resets_at: "" },
};

afterEach(() => { cleanup(); localStorage.clear(); vi.clearAllMocks(); setLanguage("ru"); });

it.each([
  ["ru", "Новое: карточки слов", "Закрыть"],
  ["en", "New: Word cards", "Close"],
] as const)("dismisses once per account and updates the server in %s", async (language, title, close) => {
  setLanguage(language);
  const returning = { ...account, word_cards_announcement_dismissed: false };
  const { unmount } = render(<WordCardsAnnouncement account={returning} />);
  expect(screen.getByRole("complementary", { name: title })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: close }));
  expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  await waitFor(() => expect(dismissWordCardsAnnouncement).toHaveBeenCalledWith(expect.any(AbortSignal)));
  unmount();
  render(<WordCardsAnnouncement account={returning} />);
  expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
});

it("does not show to a new account or one dismissed on another device", () => {
  const { rerender } = render(<WordCardsAnnouncement account={{ ...account, registered_at: "2026-12-02T00:00:00Z" }} />);
  expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  rerender(<WordCardsAnnouncement account={{ ...account, word_cards_announcement_dismissed: true }} />);
  expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
});

it("remembers the dismissal with the preceding server version and separates accounts", () => {
  const { unmount } = render(<WordCardsAnnouncement account={account} />);
  fireEvent.click(screen.getByRole("button", { name: "Закрыть" }));
  unmount();
  const reload = render(<WordCardsAnnouncement account={account} />);
  expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  expect(dismissWordCardsAnnouncement).not.toHaveBeenCalled();
  reload.unmount();
  render(<WordCardsAnnouncement account={{ ...account, id: "learner-2" }} />);
  expect(screen.getByRole("complementary")).toBeVisible();
});
