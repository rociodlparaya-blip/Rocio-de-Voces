import type { L } from "@/sanity/lib/types";
import type { Lang } from "../i18n";

/** The text in the visitor's language, falling back to Spanish so nothing renders blank. */
export function tr(field: L | undefined, lang: Lang): string {
  return (field?.[lang] || field?.es || "").trim();
}

/** Paragraphs separated by a blank line in the panel. */
export function paragraphs(field: L | undefined, lang: Lang): string[] {
  return tr(field, lang)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** YouTube id from any of its URL shapes. */
export function youtubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/.exec(url);
  return m ? m[1] : null;
}

export function formatDate(iso: string | null | undefined, lang: Lang) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString(lang === "es" ? "es-AR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/**
 * An area's full name split at its one-word concept: "Periodismo" | "y coberturas internacionales".
 * The concept stays upright and the rest is set in her italic; a title that does not open with its
 * concept is returned whole.
 */
export function splitTitle(title: string, concept: string): [string, string] {
  const c = concept.trim();
  if (!c || title.length <= c.length) return [title, ""];
  if (title.slice(0, c.length).toLocaleLowerCase() !== c.toLocaleLowerCase()) return [title, ""];
  const rest = title.slice(c.length);
  if (!/^\s/.test(rest)) return [title, ""];
  return [title.slice(0, c.length), rest.trim()];
}

const NEWS_TZ = "America/Argentina/Buenos_Aires";

/** A story's date as a newspaper prints it, on Argentine time: "9 de noviembre de 2026". */
export function formatNewsDate(iso: string | null | undefined, lang: Lang) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(lang === "es" ? "es-AR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: NEWS_TZ,
  });
}

/** Date and hour for the story's own byline: "9 de noviembre de 2026, 14:30". */
export function formatNewsDateTime(iso: string | null | undefined, lang: Lang) {
  if (!iso) return "";
  return new Date(iso).toLocaleString(lang === "es" ? "es-AR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: NEWS_TZ,
  });
}

/** Minutes to read a Portable Text body at an unhurried 200 words a minute (never less than one). */
export function readingMinutes(blocks: { _type: string; children?: { text?: string }[] }[] | null | undefined) {
  const words = (blocks ?? [])
    .filter((b) => b._type === "block")
    .flatMap((b) => b.children ?? [])
    .map((c) => c.text ?? "")
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
