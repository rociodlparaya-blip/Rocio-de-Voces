"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { CheckIcon, CopyIcon } from "./icons";

type Choice = { q: string; options: readonly string[] };
type Text = { q: string; placeholder: string };

export type QuoteLabels = {
  steps: {
    business: Choice;
    need: Choice;
    project: Text;
    budget: Text;
    place: Text;
    name: Text;
    contact: {
      q: string;
      help: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
    };
  };
  ok: string;
  send: string;
  pressEnter: string;
  newLine: string;
  pressKey: string;
  required: string;
  invalidEmail: string;
  pickOne: string;
  progress: string;
  prev: string;
  next: string;
  stepOf: string;
  subject: string;
  bodyIntro: string;
  doneTitle: string;
  doneBody: string;
  copyMessage: string;
  copied: string;
  edit: string;
};

type Key = "business" | "need" | "project" | "budget" | "place" | "name" | "contact";
const ORDER: Key[] = ["business", "need", "project", "budget", "place", "name", "contact"];
const CHOICES: Key[] = ["business", "need"];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Values = Record<Exclude<Key, "contact">, string> & { email: string; phone: string };

/**
 * The brand quote, one question at a time: a numbered question, lettered choices that answer with
 * a click or a key, text that goes on with Enter, a progress line and two arrows at the foot of
 * the card. At the end it writes the email to Rocío in the visitor's own mail app, like the main form.
 */
export function CotizarMarca({ to, labels }: { to: string; labels: QuoteLabels }) {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({
    business: "",
    need: "",
    project: "",
    budget: "",
    place: "",
    name: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef(0);
  const started = useRef(false);

  const key = ORDER[step];
  const total = ORDER.length;
  const s = labels.steps;

  // A new question takes the focus (its field, or the question itself), but not on first load.
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      return;
    }
    const root = stepRef.current;
    if (!root) return;
    const field = root.querySelector<HTMLElement>("input[type=text], input[type=email], input[type=tel], textarea");
    (field ?? root.querySelector<HTMLElement>(".cq-pregunta"))?.focus({ preventScroll: true });
  }, [step, done]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const problem = (k: Key, v: Values = values): string => {
    if (k === "business" || k === "need") return v[k] ? "" : labels.pickOne;
    if (k === "budget") return "";
    if (k === "contact") {
      if (!v.email.trim()) return labels.required;
      return EMAIL_RE.test(v.email.trim()) ? "" : labels.invalidEmail;
    }
    return v[k].trim() ? "" : labels.required;
  };

  const answered = ORDER.filter((k) => !problem(k) && (k !== "budget" || values.budget.trim())).length;
  const percent = Math.round((answered / total) * 100);

  const go = (to: number) => {
    window.clearTimeout(advanceTimer.current);
    setError("");
    setStep(Math.max(0, Math.min(total - 1, to)));
  };

  const next = (v: Values = values) => {
    const p = problem(key, v);
    if (p) {
      setError(p);
      return;
    }
    if (step === total - 1) send(v);
    else go(step + 1);
  };

  const set = (k: keyof Values, value: string) => {
    setValues((cur) => ({ ...cur, [k]: value }));
    if (error) setError("");
  };

  // A choice made with the pointer or its letter goes on by itself, after the tick shows.
  const choose = (k: "business" | "need", option: string, advance: boolean) => {
    const v = { ...values, [k]: option };
    setValues(v);
    setError("");
    if (advance) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = window.setTimeout(() => next(v), 420);
    }
  };

  const message = (v: Values) => {
    const name = v.name.trim();
    const subject = labels.subject.replace("{name}", name);
    const lines = [
      labels.bodyIntro,
      "",
      `${s.business.q} ${v.business}`,
      `${s.need.q} ${v.need}`,
      "",
      `${s.project.q}:`,
      v.project.trim(),
      "",
      ...(v.budget.trim() ? [`${s.budget.q} ${v.budget.trim()}`] : []),
      `${s.place.q} ${v.place.trim()}`,
      "",
      "—",
      name,
      v.email.trim(),
      ...(v.phone.trim() ? [`WhatsApp: ${v.phone.trim()}`] : []),
    ];
    return { subject, body: lines.join("\n") };
  };

  const send = (v: Values) => {
    const { subject, body } = message(v);
    window.location.assign(`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setDone(true);
  };

  const copy = async () => {
    const { subject, body } = message(values);
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  // Letters choose on a choice step; Enter goes on from a text field (Shift + Enter breaks a line).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement;
    const typing = target.matches("input[type=text], input[type=email], input[type=tel], textarea");
    if (CHOICES.includes(key) && !typing && /^[a-z]$/i.test(e.key)) {
      const options = s[key as "business" | "need"].options;
      const i = LETTERS.indexOf(e.key.toUpperCase());
      if (i >= 0 && i < options.length) {
        e.preventDefault();
        choose(key as "business" | "need", options[i], true);
      }
      return;
    }
    if (e.key === "Enter" && !(target.tagName === "TEXTAREA" && e.shiftKey) && target.tagName !== "BUTTON") {
      e.preventDefault();
      next();
    }
  };

  const id = (k: string) => `${uid}-${k}`;
  const errorId = id("error");
  const num = step + 1;

  if (done) {
    return (
      <div className="cq-card">
        <div className="cq-paso cq-listo" ref={stepRef} role="status">
          <h2 className="cq-pregunta" tabIndex={-1}>
            <CheckIcon />
            {labels.doneTitle}
          </h2>
          <p className="cq-ayuda">
            {labels.doneBody}{" "}
            <a href={`mailto:${to}`}>{to}</a>.
          </p>
          <div className="cq-acciones">
            <button type="button" className="cq-ok" onClick={copy}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? labels.copied : labels.copyMessage}
            </button>
            <button type="button" className="cq-volver" onClick={() => setDone(false)}>
              {labels.edit}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const head = (text: string, required = true, htmlFor?: string) => {
    const inner = (
      <>
        <span className="cq-num" aria-hidden="true">
          {num}
          <svg viewBox="0 0 11 10" width="11" height="10">
            <path d="M7.586 5 4.293 1.707 5.707.293 10.414 5 5.707 9.707 4.293 8.293z" />
            <path d="M8 4v2H0V4z" />
          </svg>
        </span>
        <span className="cq-texto">
          {text}
          {required && (
            <span className="cq-req" aria-hidden="true">
              *
            </span>
          )}
        </span>
      </>
    );
    return htmlFor ? (
      <label className="cq-pregunta" htmlFor={htmlFor} tabIndex={-1}>
        {inner}
      </label>
    ) : (
      <legend className="cq-pregunta" tabIndex={-1}>
        {inner}
      </legend>
    );
  };

  const okRow = (last = false, textarea = false) => (
    <div className="cq-acciones">
      <button type="button" className="cq-ok" onClick={() => next()}>
        {last ? labels.send : labels.ok}
        <CheckIcon />
      </button>
      <span className="cq-hint" aria-hidden="true">
        {textarea ? labels.newLine : labels.pressEnter}
      </span>
    </div>
  );

  const errorLine = error ? (
    <p className="cq-error" id={errorId} role="alert">
      {error}
    </p>
  ) : null;

  const text = (k: "project" | "budget" | "place" | "name", opts: { area?: boolean; required?: boolean; auto?: string } = {}) => {
    const t = s[k];
    const props = {
      id: id(k),
      value: values[k],
      placeholder: t.placeholder,
      onChange: (e: { currentTarget: { value: string } }) => set(k, e.currentTarget.value),
      "aria-required": opts.required !== false || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? errorId : undefined,
      className: "cq-campo",
    };
    return (
      <>
        {head(t.q, opts.required !== false, id(k))}
        {opts.area ? (
          <textarea {...props} rows={3} />
        ) : (
          <input {...props} type="text" autoComplete={opts.auto ?? "off"} />
        )}
        {errorLine}
        {okRow(false, opts.area)}
      </>
    );
  };

  return (
    <div className="cq-card">
      <p className="sr-only" aria-live="polite">
        {labels.stepOf.replace("{n}", String(num)).replace("{total}", String(total))}
      </p>

      <div className="cq-paso" key={step} ref={stepRef} onKeyDown={onKeyDown}>
        {CHOICES.includes(key) ? (
          <fieldset className="cq-grupo" aria-describedby={error ? errorId : undefined}>
            {head(s[key as "business" | "need"].q)}
            <p className="sr-only">{labels.pressKey}</p>
            <ul className="cq-opciones">
              {s[key as "business" | "need"].options.map((o, i) => {
                const k = key as "business" | "need";
                const on = values[k] === o;
                return (
                  <li key={o}>
                    <label className="cq-opcion" data-on={on || undefined}>
                      <input
                        type="radio"
                        name={id(k)}
                        value={o}
                        checked={on}
                        onChange={() => choose(k, o, false)}
                        onClick={(e: MouseEvent<HTMLInputElement>) => {
                          // A real click (pointer) goes on; a click made by the keyboard does not.
                          if (e.detail > 0) choose(k, o, true);
                        }}
                      />
                      <span className="cq-letra" aria-hidden="true">
                        {LETTERS[i]}
                      </span>
                      <span className="cq-etiqueta">{o}</span>
                      <CheckIcon className="cq-tilde" />
                    </label>
                  </li>
                );
              })}
            </ul>
            {errorLine}
          </fieldset>
        ) : key === "project" ? (
          text("project", { area: true })
        ) : key === "budget" ? (
          text("budget", { required: false })
        ) : key === "place" ? (
          text("place", { auto: "address-level2" })
        ) : key === "name" ? (
          text("name", { auto: "name" })
        ) : (
          <>
            {head(s.contact.q, true, id("email"))}
            <p className="cq-ayuda">{s.contact.help}</p>
            <input
              id={id("email")}
              className="cq-campo"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={s.contact.emailPlaceholder}
              value={values.email}
              onChange={(e) => set("email", e.currentTarget.value)}
              aria-required
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
            />
            <label className="cq-sub" htmlFor={id("phone")}>
              {s.contact.phone}
            </label>
            <input
              id={id("phone")}
              className="cq-campo"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={s.contact.phonePlaceholder}
              value={values.phone}
              onChange={(e) => set("phone", e.currentTarget.value)}
            />
            {errorLine}
            {okRow(true)}
          </>
        )}
      </div>

      {/* The foot of the card: how far along, and the two arrows. */}
      <div className="cq-pie">
        <div className="cq-progreso">
          <span>{labels.progress.replace("{n}", String(percent))}</span>
          <span className="cq-barra" aria-hidden="true">
            <span style={{ width: `${percent}%` }} />
          </span>
        </div>
        <div className="cq-flechas">
          <button type="button" aria-label={labels.prev} disabled={step === 0} onClick={() => go(step - 1)}>
            <svg viewBox="0 0 20 12" aria-hidden="true">
              <path d="M2 10 10 2l8 8" />
            </svg>
          </button>
          <button type="button" aria-label={labels.next} disabled={step === total - 1} onClick={() => next()}>
            <svg viewBox="0 0 20 12" aria-hidden="true">
              <path d="M2 2l8 8 8-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
