import { useRef, useState } from "react";
import { saveWordCard } from "./api/wordCards";
import { t, type InterfaceLanguage } from "./i18n";

export function SaveWordOffer({ exerciseId, word, language, ask, onSaved }: {
  exerciseId: string; word: string; language: InterfaceLanguage; ask: boolean; onSaved: (created: boolean) => void;
}) {
  const [state, setState] = useState<"idle" | "dismissed" | "busy" | "saved" | "existing" | "error">("idle");
  const pending = useRef(false);

  async function save() {
    if (pending.current) return;
    pending.current = true;
    setState("busy");
    try {
      const result = await saveWordCard(exerciseId, word, language);
      setState(result.created ? "saved" : "existing");
      onSaved(result.created);
    } catch {
      setState("error");
    } finally {
      pending.current = false;
    }
  }

  if (state === "saved" || state === "existing")
    return <span role="status">{t(state === "saved" ? "Добавлено в слова" : "Уже в словах")}</span>;
  const prompt = ask && state === "idle";
  return <span className="word-offer">
    {prompt && <strong>{t("Добавить слово для запоминания?")}</strong>}
    {state === "error" && <span className="words-error" role="alert">{t("Не удалось добавить слово.")}</span>}
    <span className="words-actions">
      <button type="button" disabled={state === "busy"} onClick={() => void save()}>
        {t(state === "busy" ? "Добавляем…" : state === "error" ? "Повторить добавление" : "Добавить в слова")}
      </button>
      {prompt && <button type="button" onClick={() => setState("dismissed")}>{t("Не сейчас")}</button>}
    </span>
  </span>;
}
