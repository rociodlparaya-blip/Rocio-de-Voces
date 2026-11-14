"use client";

import { useSearchParams } from "next/navigation";
import { cloneElement, useId, useRef, useState, type FormEvent } from "react";
import { CheckIcon, CopyIcon, MailIcon } from "./icons";

export type FormType = "periodismo" | "locucion" | "conduccion" | "marcas" | "otros";
const TYPES: FormType[] = ["periodismo", "locucion", "conduccion", "marcas", "otros"];

type Labels = {
  typeLegend: string;
  types: Record<FormType, string>;
  name: string;
  company: string;
  email: string;
  project: string;
  projectHint: string;
  details: string;
  detailsHint: string;
  optional: string;
  submit: string;
  required: string;
  invalidEmail: string;
  pickType: string;
  errorSummary: string;
  doneTitle: string;
  doneBody: string;
  copyMessage: string;
  copied: string;
  edit: string;
  subject: string;
  bodyIntro: string;
};

type Values = { type: FormType | ""; name: string; company: string; email: string; project: string; details: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Reads ?tipo= so every "Pedir una cotización" button arrives with its type already chosen, and
 * ?sobre= so a course's button arrives with the course named.
 */
export function ContactFormWithType(props: { to: string; labels: Labels }) {
  const params = useSearchParams();
  const tipo = params.get("tipo");
  const initial = TYPES.includes(tipo as FormType) ? (tipo as FormType) : "";
  const about = (params.get("sobre") ?? "").slice(0, 120);
  return <ContactForm {...props} initialType={initial} initialProject={about} key={`${initial}|${about}`} />;
}

/**
 * "Creemos juntos": a short brief that becomes an email to Rocío, written and addressed,
 * in the visitor's own mail app. Nothing is sent from the site.
 */
export function ContactForm({
  to,
  labels,
  initialType = "",
  initialProject = "",
}: {
  to: string;
  labels: Labels;
  initialType?: FormType | "";
  initialProject?: string;
}) {
  const uid = useId();
  const [values, setValues] = useState<Values>({ type: initialType, name: "", company: "", email: "", project: initialProject, details: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof Values) => (e: { currentTarget: { value: string } }) => {
    const v = e.currentTarget.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const validate = (v: Values): Errors => {
    const out: Errors = {};
    if (!v.type) out.type = labels.pickType;
    if (!v.name.trim()) out.name = labels.required;
    if (!v.email.trim()) out.email = labels.required;
    else if (!EMAIL_RE.test(v.email.trim())) out.email = labels.invalidEmail;
    if (!v.project.trim()) out.project = labels.required;
    return out;
  };

  const message = () => {
    const typeLabel = values.type ? labels.types[values.type] : "";
    const subject = labels.subject.replace("{type}", typeLabel).replace("{name}", values.name.trim());
    const lines = [
      labels.bodyIntro,
      "",
      values.project.trim(),
      ...(values.details.trim() ? ["", `${labels.details}:`, values.details.trim()] : []),
      "",
      "—",
      values.name.trim(),
      ...(values.company.trim() ? [values.company.trim()] : []),
      values.email.trim(),
    ];
    return { subject, body: lines.join("\n") };
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    const { subject, body } = message();
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDone(true);
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  const copy = async () => {
    const { subject, body } = message();
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const id = (k: string) => `${uid}-${k}`;
  const errorList = Object.entries(errors).filter(([, v]) => v) as [keyof Values, string][];
  const fieldLabel: Record<keyof Values, string> = {
    type: labels.typeLegend,
    name: labels.name,
    company: labels.company,
    email: labels.email,
    project: labels.project,
    details: labels.details,
  };

  if (done) {
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <h2>{labels.doneTitle}</h2>
        <p>
          {labels.doneBody}{" "}
          <a href={`mailto:${to}`} className="form-done-mail">
            {to}
          </a>
          .
        </p>
        <div className="form-actions">
          <button type="button" className="btn btn--primary" onClick={copy}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? labels.copied : labels.copyMessage}
          </button>
          <button type="button" className="btn" onClick={() => setDone(false)}>
            {labels.edit}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="brief" onSubmit={onSubmit} noValidate>
      {errorList.length > 0 && (
        <div className="form-errors" ref={summary} tabIndex={-1} role="alert">
          <p>{labels.errorSummary}</p>
          <ul>
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a href={`#${k === "type" ? id("type-0") : id(k)}`}>
                  {fieldLabel[k]}: {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <fieldset className="field field--types" aria-describedby={errors.type ? id("type-err") : undefined}>
        <legend>{labels.typeLegend}</legend>
        <div className="types">
          {TYPES.map((tp, i) => (
            <label key={tp} className="type">
              <input
                type="radio"
                id={id(`type-${i}`)}
                name="type"
                value={tp}
                checked={values.type === tp}
                onChange={set("type")}
                aria-invalid={!!errors.type || undefined}
              />
              <span>{labels.types[tp]}</span>
            </label>
          ))}
        </div>
        {errors.type && (
          <p className="field-error" id={id("type-err")}>
            {errors.type}
          </p>
        )}
      </fieldset>

      <div className="field-row">
        <Field id={id("name")} label={labels.name} error={errors.name}>
          <input id={id("name")} name="name" autoComplete="name" value={values.name} onChange={set("name")} />
        </Field>
        <Field id={id("company")} label={labels.company} optional={labels.optional}>
          <input id={id("company")} name="company" autoComplete="organization" value={values.company} onChange={set("company")} />
        </Field>
      </div>

      <Field id={id("email")} label={labels.email} error={errors.email}>
        <input
          id={id("email")}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={set("email")}
        />
      </Field>

      <Field id={id("project")} label={labels.project} hint={labels.projectHint} error={errors.project}>
        <textarea id={id("project")} name="project" rows={5} value={values.project} onChange={set("project")} />
      </Field>

      <Field id={id("details")} label={labels.details} hint={labels.detailsHint} optional={labels.optional}>
        <textarea id={id("details")} name="details" rows={3} value={values.details} onChange={set("details")} />
      </Field>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary btn--wide">
          <MailIcon />
          {labels.submit}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: string;
  children: React.ReactElement<{ "aria-describedby"?: string; "aria-invalid"?: boolean }>;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const control = cloneElement(children, { "aria-describedby": describedBy, "aria-invalid": error ? true : undefined });
  return (
    <div className="field" data-invalid={!!error || undefined}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field-optional"> ({optional})</span>}
      </label>
      {hint && (
        <p className="field-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {control}
      {error && (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}
