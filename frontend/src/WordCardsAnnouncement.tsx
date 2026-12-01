import { useEffect, useState } from "react";
import { dismissWordCardsAnnouncement } from "./api/users";
import { t } from "./i18n";
import type { CurrentUser } from "./types/auth";

// Accounts present when the Words section first went live already knew the app.
const wordsLaunch = Date.parse("2026-12-01T08:44:00Z");

function readDismissed(key: string): boolean {
  try { return localStorage.getItem(key) === "1"; }
  catch { return false; }
}

export function WordCardsAnnouncement({ account }: { account: CurrentUser }) {
  const key = `serbotalk.announcement.word-cards.v1.${account.id}`;
  const serverDismissed = account.word_cards_announcement_dismissed;
  const [dismissed, setDismissed] = useState(() => readDismissed(key));
  const eligible = Date.parse(account.registered_at) < wordsLaunch;

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key && event.newValue === "1") setDismissed(true);
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key]);

  useEffect(() => {
    if (!eligible || !dismissed || serverDismissed !== false) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10_000);
    void dismissWordCardsAnnouncement(controller.signal).catch(() => undefined)
      .finally(() => window.clearTimeout(timer));
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [eligible, dismissed, serverDismissed]);

  function close() {
    setDismissed(true);
    try { localStorage.setItem(key, "1"); } catch { /* Dismissal still applies to this session. */ }
  }

  if (!eligible || dismissed || serverDismissed) return null;
  const title = t("Новое: карточки слов");
  return <aside className="words-announcement" aria-label={title} onKeyDown={event => {
    if (event.key === "Escape") close();
  }}>
    <div role="status">
      <strong>{title}</strong>
      <p>{t("Откройте подсказку в тренировке, сохраните нужное слово и повторяйте его по карточкам в разделе «Слова».")}</p>
    </div>
    <button type="button" onClick={close}>{t("Закрыть")}</button>
  </aside>;
}
