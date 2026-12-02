import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { BackendError } from "./api/training";
import { listWordCards, nextWordCard, pauseWordCard, rateWordCard, removeWordCard, type Rating, type WordCard, type WordSummary } from "./api/wordCards";
import { getLocale, t, useLanguage } from "./i18n";
import { displaySerbian, type SerbianAlphabet } from "./serbianScript";

const ratings: [Rating, string][] = [
  ["again", "Не вспомнил"], ["hard", "Трудно"], ["good", "Вспомнил"], ["easy", "Легко"],
];

function intervalLabel(seconds: number): string {
  const format = new Intl.NumberFormat(getLocale(), { style: "unit", unit: seconds < 3600 ? "minute" : seconds < 86400 ? "hour" : "day" });
  return format.format(Math.max(1, Math.round(seconds / (seconds < 3600 ? 60 : seconds < 86400 ? 3600 : 86400))));
}

function WordCardExample({ card, alphabet }: { card: WordCard; alphabet: SerbianAlphabet }) {
  const { example_sr: example, example_highlight: span } = card;
  // API offsets count Unicode characters, including any before the Serbian target.
  const characters = Array.from(example);
  if (!span || span.start < 0 || span.end <= span.start || span.end > characters.length) {
    return <p lang="sr">{displaySerbian(example, alphabet)}</p>;
  }
  const segment = (start: number, end?: number) => displaySerbian(characters.slice(start, end).join(""), alphabet);
  return <p lang="sr">{segment(0, span.start)}<span className="words-example-focus">{segment(span.start, span.end)}</span>{segment(span.end)}</p>;
}

function localTime(value: string): string {
  return new Intl.DateTimeFormat(getLocale(), { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
}

export function WordDialog({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, []);
  return <dialog className="words-dialog" ref={ref} aria-label={label} onCancel={event => { event.preventDefault(); onClose(); }}>{children}</dialog>;
}

export function WordsView({ alphabet, initialSummary, onClose, onSummary, onDelete }: {
  alphabet: SerbianAlphabet; initialSummary?: WordSummary; onClose: () => void; onSummary: (summary: WordSummary) => void; onDelete?: () => void;
}) {
  const language = useLanguage();
  const [mode, setMode] = useState<"study" | "list">("study");
  const [summary, setSummary] = useState(initialSummary);
  const [session, setSession] = useState<Awaited<ReturnType<typeof nextWordCard>>>();
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<WordCard[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string>();
  const [refresh, setRefresh] = useState(0);
  const [pending, setPending] = useState<{ rating: Rating; id: string }>();
  const writing = useRef(false);

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const result = await nextWordCard(signal);
      if (signal?.aborted) return;
      setSession(result);
      setRevealed(false);
      setPending(undefined);
      setError("");
      setSummary(result.summary);
      onSummary(result.summary);
    } catch {
      if (!signal?.aborted) setError("Не удалось загрузить карточки.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [onSummary]);

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => { if (!controller.signal.aborted) void load(controller.signal); });
    return () => controller.abort();
  }, [load]);

  const loadList = useCallback(async (offset: number, signal?: AbortSignal) => {
    try {
      const result = await listWordCards(query.trim(), offset, signal);
      if (!signal?.aborted) {
        setItems(current => offset ? [...current, ...result.cards] : result.cards);
        setHasMore(result.has_more);
        setError("");
      }
    } catch {
      if (!signal?.aborted) setError("Не удалось загрузить карточки.");
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    if (mode !== "list") return;
    const controller = new AbortController();
    queueMicrotask(() => { if (!controller.signal.aborted) void loadList(0, controller.signal); });
    return () => controller.abort();
  }, [mode, loadList, refresh]);

  const card = session?.card;
  const waitingUntil = summary && (summary.remaining === 0 ? summary.resets_at : !card ? summary.next_due_at : null);
  useEffect(() => {
    if (!waitingUntil || mode === "list") return;
    const delay = Math.max(1000, new Date(waitingUntil).getTime() - Date.now() + 250);
    if (delay > 2_147_483_647) return;
    const timer = window.setTimeout(() => { void load(); }, delay);
    return () => window.clearTimeout(timer);
  }, [waitingUntil, load, mode]);

  function reload() {
    setLoading(true);
    setError("");
    void load();
  }

  function reloadList(offset: number) {
    setLoading(true);
    setError("");
    void loadList(offset);
  }

  function resumeStudy() {
    setMode("study");
    setError("");
    setDeleteId(undefined);
    reload();
  }

  async function rate(rating: Rating) {
    if (!card || writing.current || (pending && pending.rating !== rating)) return;
    writing.current = true;
    const selection = pending ?? { rating, id: crypto.randomUUID() };
    setPending(selection);
    setBusy(true);
    setError("");
    try {
      await rateWordCard(card, rating, selection.id);
      setLoading(true);
      setSession(undefined);
      await load();
    } catch (error) {
      if (error instanceof BackendError && [404, 409, 429].includes(error.status)) {
        setSession(undefined);
        setLoading(true);
        await load();
      } else {
        setError("Не удалось сохранить оценку. Повторите отправку.");
      }
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }

  async function update(card: WordCard, remove: boolean) {
    if (writing.current) return;
    writing.current = true;
    setBusy(true);
    setError("");
    try {
      if (remove) {
        await removeWordCard(card.id);
        onDelete?.();
      } else await pauseWordCard(card.id, !card.paused);
      setDeleteId(undefined);
      setLoading(true);
      setRefresh(value => value + 1);
    } catch {
      setError("Не удалось изменить карточку.");
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }

  return <WordDialog label={t("Слова")} onClose={onClose}>
    <header className="words-heading">
      <button className="words-close" type="button" aria-label={t("Закрыть")} onClick={onClose}>×</button>
      <h2>{t("Слова")}</h2>
    </header>
    <section className="words-progress">
      <div className="words-counts" aria-live="polite">
        <span>{t("К повторению")} <strong>{summary ? summary.new + summary.due : "—"}</strong></span>
        <span>{t("Сегодня")} <strong>{summary ? `${summary.remaining} / ${summary.limit}` : "—"}</strong></span>
      </div>
      {summary && <progress aria-label={t("Осталось повторений сегодня")} max={summary.limit} value={summary.remaining} />}
    </section>
    <div className={mode === "study" ? "words-body words-body--study" : "words-body"}>
      {error && <p className="words-error" role="alert">{t(error)}</p>}
      {loading && <p role="status" className={mode === "study" ? "words-card-loading" : undefined}>
        {t(mode === "study" ? "Загружаем карточку" : "Загружаем карточки…")}
      </p>}
      {!loading && mode === "study" && !session && <button type="button" onClick={reload}>{t("Повторить загрузку")}</button>}
      {!loading && mode === "study" && session && !card && summary && <div role="status">
        <p>{t(summary.remaining === 0 ? "Дневной лимит повторений исчерпан." : summary.total === 0
          ? "Картотека пока пуста. Добавьте слово из подсказки в тренировке."
          : "Сейчас нет карточек к повторению.")}</p>
        {waitingUntil && <p>{t(summary.remaining === 0 ? "Лимит обновится" : "Следующее повторение")} <time dateTime={waitingUntil}>{localTime(waitingUntil)}</time></p>}
      </div>}
      {mode === "study" && card && !loading && <article className={revealed ? "words-card words-card--revealed" : "words-card"}>
        {revealed && <p className="words-answer" lang="sr">{displaySerbian(card.lemma_sr, alphabet)}</p>}
        <h3 lang={language}>{language === "en" ? card.translation_en : card.translation_ru}</h3>
        {revealed && <div className="words-examples">
          <WordCardExample card={card} alphabet={alphabet} />
          <p className="words-example-source" lang={card.source_language}>{card.source_text}</p>
        </div>}
      </article>}
      {mode === "list" && <>
        <h3>{t("Картотека слов")}</h3>
        <label className="words-search">{t("Поиск слов")} <input value={query} maxLength={120} onChange={event => { setItems([]); setHasMore(false); setLoading(true); setQuery(event.target.value); }} /></label>
        {!loading && !error && items.length === 0 && <p>{t("Слова не найдены.")}</p>}
        {error && !busy && <button type="button" onClick={() => reloadList(0)}>{t("Повторить загрузку")}</button>}
        <ul className="words-list">{items.map(item => <li key={item.id}>
          <div><strong lang="sr">{displaySerbian(item.lemma_sr, alphabet)}</strong> · {language === "en" ? item.translation_en : item.translation_ru}</div>
          <div className="words-actions">
            {deleteId === item.id ? <>
              <span>{t("Удалить карточку?")}</span>
              <button type="button" disabled={busy} onClick={() => void update(item, true)}>{t("Удалить")}</button>
              <button type="button" disabled={busy} onClick={() => setDeleteId(undefined)}>{t("Отмена")}</button>
            </> : <>
              <button type="button" disabled={busy || loading} onClick={() => void update(item, false)}>{t(item.paused ? "Возобновить повторения" : "Приостановить повторения")}</button>
              <button type="button" disabled={busy || loading} onClick={() => setDeleteId(item.id)}>{t("Удалить")}</button>
            </>}
          </div>
        </li>)}</ul>
        {hasMore && <button type="button" disabled={loading || busy} onClick={() => reloadList(items.length)}>{t("Показать ещё")}</button>}
      </>}
    </div>
    <footer className="words-footer">
      {mode === "study" && card && !loading && (revealed ? <div className="words-ratings">
        {ratings.map(([rating, label]) => <button key={rating} type="button" data-rating={rating} disabled={busy || !!pending && pending.rating !== rating} onClick={() => void rate(rating)}>
          {t(label)}<small>{intervalLabel(session?.intervals_seconds[rating] ?? 60)}</small>
        </button>)}
      </div> : <button className="words-reveal" type="button" onClick={() => setRevealed(true)}>{t("Показать перевод")}</button>)}
      {mode === "list"
        ? <button type="button" onClick={resumeStudy} disabled={busy}>{t("Назад к словам")}</button>
        : <button className="words-collection" type="button" disabled={loading || busy} onClick={() => {
            setMode("list"); setItems([]); setHasMore(false); setLoading(true);
          }}>{t("Картотека слов")}</button>}
    </footer>
  </WordDialog>;
}
