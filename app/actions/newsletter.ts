"use server";

import { createHash } from "node:crypto";
import { writeClient } from "@/sanity/lib/write";

export type NewsletterState = { status: "idle" | "ok" | "invalid" | "error"; email?: string };

const SOURCES = new Set(["home", "noticias", "nota"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Signs someone up for her newsletter. The address is stored in the panel under a private id
 * (newsletter.<hash of the address>), so signing up twice keeps one entry and the list never
 * reaches the public dataset.
 */
export async function suscribir(_prev: NewsletterState, form: FormData): Promise<NewsletterState> {
  // A field people never see: whoever fills it in is a bot, and gets the thanks without a record.
  if (String(form.get("sitio") ?? "") !== "") return { status: "ok" };

  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return { status: "invalid", email };

  const lang = form.get("lang") === "en" ? "en" : "es";
  const rawSource = String(form.get("source") ?? "");
  const source = SOURCES.has(rawSource) ? rawSource : "noticias";
  const id = `newsletter.${createHash("sha256").update(email).digest("hex").slice(0, 32)}`;

  try {
    await writeClient().createIfNotExists({
      _id: id,
      _type: "suscriptor",
      email,
      lang,
      source,
      subscribedAt: new Date().toISOString(),
    });
    return { status: "ok", email };
  } catch (error) {
    console.error("newsletter: no se pudo guardar la suscripción", error);
    return { status: "error", email };
  }
}
