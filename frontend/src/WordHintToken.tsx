import { useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

export function WordHintToken({ word, used, disabled, active, translation, onClick, onDismiss, actions, dialogLabel }: {
  word: string; used: boolean; disabled: boolean; active: boolean;
  actions?: ReactNode; dialogLabel?: string;
  translation: string; onClick: () => void; onDismiss: () => void;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  const tooltip = useRef<HTMLSpanElement>(null);
  const interactive = Boolean(actions);

  useLayoutEffect(() => {
    if (!active) return;
    const dismissOutside = (event: Event) => {
      if (event.target instanceof Node && !anchor.current?.contains(event.target) && !tooltip.current?.contains(event.target)) onDismiss();
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        anchor.current?.querySelector("button")?.focus();
        onDismiss();
      }
    };
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside, true);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside, true);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [active, onDismiss]);

  useLayoutEffect(() => {
    if (!active) return;
    const position = () => {
      if (!anchor.current || !tooltip.current) return;
      const viewport = window.visualViewport;
      const viewportLeft = viewport?.offsetLeft ?? 0;
      const viewportTop = viewport?.offsetTop ?? 0;
      const width = viewport?.width ?? window.innerWidth;
      const height = viewport?.height ?? window.innerHeight;
      const margin = 12;
      const box = anchor.current.getBoundingClientRect();
      const popup = tooltip.current;
      popup.style.maxWidth = `${Math.max(1, width - margin * 2)}px`;
      const size = popup.getBoundingClientRect();
      const center = box.left + box.width / 2;
      const left = Math.max(viewportLeft + margin, Math.min(center - size.width / 2, viewportLeft + width - margin - size.width));
      const phrase = interactive ? anchor.current.closest(".interactive-phrase")?.getBoundingClientRect() : undefined;
      const above = (phrase ?? box).top - size.height - 10;
      const below = (phrase ?? box).bottom + 10;
      const top = Math.max(viewportTop + margin, Math.min(above >= viewportTop + margin ? above : below, viewportTop + height - margin - size.height));
      popup.style.left = `${left}px`;
      popup.style.top = `${top}px`;
    };
    position();
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(position);
    if (anchor.current) observer?.observe(anchor.current);
    if (tooltip.current) observer?.observe(tooltip.current);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    window.visualViewport?.addEventListener("resize", position);
    window.visualViewport?.addEventListener("scroll", position);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
      window.visualViewport?.removeEventListener("resize", position);
      window.visualViewport?.removeEventListener("scroll", position);
    };
  }, [active, translation, interactive]);

  return <span className="word-wrap" ref={anchor}>
    <button className={used ? "word-token is-used" : "word-token"} type="button" aria-haspopup={actions ? "dialog" : undefined} aria-expanded={actions ? active : undefined} disabled={disabled}
      onKeyDown={event => {
        const action = tooltip.current?.querySelector<HTMLButtonElement>("button:not(:disabled)");
        if (event.key === "Tab" && !event.shiftKey && action) { event.preventDefault(); action.focus(); }
      }} onClick={onClick}>{word}</button>
    {active && createPortal(
      <span ref={tooltip} className={actions ? "word-tooltip word-tooltip--interactive" : "word-tooltip"} role={actions ? "dialog" : "status"} aria-label={actions ? dialogLabel : undefined}>
        <span role={actions ? "status" : undefined}>{translation}</span>{actions}
      </span>, document.body)}
  </span>;
}
