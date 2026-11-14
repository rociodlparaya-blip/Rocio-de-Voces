import type { Metadata } from "next";
import { imageUrl } from "@/sanity/lib/image";
import type { SanityImage, Settings } from "@/sanity/lib/types";
import { href, OG_LOCALE, type Lang, type RouteKey } from "../i18n";
import { tr } from "./text";
import { BRAND } from "./ui";

const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadataBase = new URL(SITE_URL);

/** The full public address of a path, for sharing and structured data. */
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

/** Title, description, canonical and hreflang for one page in one language. */
export function pageMeta({
  lang,
  key,
  rest,
  title,
  description,
  settings,
  image,
  article,
  restEn,
}: {
  lang: Lang;
  key: RouteKey;
  rest?: string;
  title?: string;
  description?: string;
  settings: Settings | null;
  /** A page's own picture for link previews (a story's photo); the cover photo otherwise. */
  image?: SanityImage | null;
  /** A news story: shared as an article, with its dates and section. */
  article?: { publishedTime: string; modifiedTime?: string; section?: string };
  /** The rest of the path in English when it differs (a news section's page). */
  restEn?: string;
}): Metadata {
  const desc = description || tr(settings?.seoDescription, lang);
  const fullTitle = title ? `${title} · ${BRAND}` : `${BRAND} · ${tr(settings?.tagline, lang)}`;
  const ogSource = image ?? settings?.heroImage;
  const og = ogSource ? imageUrl(ogSource).width(1200).height(630).fit("crop").url() : undefined;
  const restEs = rest;
  const restFor = (l: Lang) => (l === "en" ? (restEn ?? rest) : restEs);
  return {
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: href(lang, key, restFor(lang)),
      languages: {
        "es-AR": href("es", key, restFor("es")),
        en: href("en", key, restFor("en")),
        "x-default": href("es", key, restFor("es")),
      },
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      siteName: BRAND,
      locale: OG_LOCALE[lang],
      images: og ? [{ url: og, width: 1200, height: 630 }] : undefined,
      ...(article
        ? { type: "article", publishedTime: article.publishedTime, modifiedTime: article.modifiedTime, section: article.section, authors: ["Rocío Araya"] }
        : { type: "website" }),
    },
    twitter: { card: og ? "summary_large_image" : "summary" },
  };
}
