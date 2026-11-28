"use client";

import { useEffect, useRef } from "react";
import { ui } from "../content/ui";
import type { Lang } from "../i18n";
import { CloseIcon } from "./icons";
import { Newsletter, NEWSLETTER_KEY } from "./newsletter";

/** How long the reader has been on the page before the window appears. */
const DELAY_MS = 2000;
/** After closing it, the window stays away this long. */
const SNOOZE_DAYS = 14;
const SNOOZE_KEY = "rdv-newsletter-cerrada";

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private windows may refuse storage; the window then simply comes back next visit.
  }
}

/**
 * The newsletter as a small window on the news pages: it opens a few seconds after arriving, once.
 * Whoever closes it does not see it again for two weeks, and whoever signs up never again.
 */
export function NewsletterModal({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const t = ui[lang].news.newsletter;

  useEffect(() => {
    if (read(NEWSLETTER_KEY)) return;
    const closedAt = Number(read(SNOOZE_KEY) ?? 0);
    if (Date.now() - closedAt < SNOOZE_DAYS * 864e5) return;

    const timer = window.setTimeout(() => {
      // Never on top of another open window (the menu, a video).
      if (document.querySelector("dialog[open]")) return;
      dialog.current?.showModal();
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <dialog
      ref={dialog}
      className="nl-modal"
      aria-label={t.kicker}
      onClose={() => {
        if (!read(NEWSLETTER_KEY)) write(SNOOZE_KEY, String(Date.now()));
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="nl-modal-caja">
        <button type="button" className="nl-modal-cerrar" onClick={() => dialog.current?.close()} aria-label={t.close}>
          <CloseIcon />
        </button>
        <Newsletter lang={lang} source="noticias" variant="modal" />
      </div>
    </dialog>
  );
}
