"use client";

import { useActionState, useEffect, useId } from "react";
import { suscribir, type NewsletterState } from "../actions/newsletter";
import { ui } from "../content/ui";
import type { Lang } from "../i18n";
import { ArrowRightIcon, CheckIcon, MailIcon } from "./icons";

/** Set in this browser once someone has signed up, so the news window stops asking. */
export const NEWSLETTER_KEY = "rdv-newsletter-suscripto";

/** Her newsletter sign-up: one field on a rounded celeste sheet, with the thanks in its place. */
export function Newsletter({
  lang,
  source,
  variant,
}: {
  lang: Lang;
  source: "home" | "noticias" | "nota";
  variant?: "modal";
}) {
  const t = ui[lang].news.newsletter;
  const id = useId();
  const [state, action, pending] = useActionState<NewsletterState, FormData>(suscribir, { status: "idle" });
  const failed = state.status === "invalid" || state.status === "error";

  useEffect(() => {
    if (state.status !== "ok") return;
    try {
      window.localStorage.setItem(NEWSLETTER_KEY, "1");
    } catch {
      // Storage refused: nothing to remember, the sign-up itself is already saved.
    }
  }, [state.status]);

  return (
    <section className={variant === "modal" ? "newsletter newsletter--modal" : "newsletter"} aria-labelledby={`${id}-t`}>
      <span className="newsletter-icono" aria-hidden="true">
        <MailIcon />
      </span>
      <div className="newsletter-copy">
        <p className="newsletter-kicker">{t.kicker}</p>
        <h2 id={`${id}-t`} className="newsletter-titulo">
          {state.status === "ok" ? t.ok : t.title}
        </h2>
        <p className="newsletter-lede">{state.status === "ok" ? t.okLede : t.lede}</p>
      </div>

      {state.status === "ok" ? (
        <p className="newsletter-hecho" role="status">
          <CheckIcon />
          {state.email}
        </p>
      ) : (
        <form className="newsletter-form" action={action}>
          <input type="hidden" name="lang" value={lang} />
          <input type="hidden" name="source" value={source} />
          {/* Left empty by people; bots fill it in. */}
          <div className="newsletter-trampa" aria-hidden="true">
            <label>
              Sitio web
              <input type="text" name="sitio" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="sr-only" htmlFor={`${id}-e`}>
            {t.label}
          </label>
          <div className="newsletter-campo" data-error={failed ? "true" : undefined}>
            <input
              id={`${id}-e`}
              type="email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder={t.placeholder}
              defaultValue={state.email}
              aria-invalid={failed || undefined}
              aria-describedby={failed ? `${id}-m` : undefined}
            />
            <button type="submit" className="pill pill--primary" disabled={pending}>
              {pending ? t.sending : t.submit}
              <ArrowRightIcon />
            </button>
          </div>
          {failed && (
            <p id={`${id}-m`} className="newsletter-error" role="alert">
              {state.status === "invalid" ? t.invalid : t.error}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
