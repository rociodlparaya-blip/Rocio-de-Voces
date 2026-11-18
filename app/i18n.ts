// Localised routes. Folders under app/(site)/[lang] use the Spanish slug; the proxy maps the English slug onto it.
// Spanish lives at the root (/periodismo), English under /en (/en/journalism).

export const LOCALES = ["es", "en"] as const;
export type Lang = (typeof LOCALES)[number];

export const isLang = (value: string): value is Lang => (LOCALES as readonly string[]).includes(value);

export const ROUTES = {
  home: { es: "", en: "" },
  voces: { es: "mis-voces", en: "my-voices" },
  periodismo: { es: "periodismo", en: "journalism" },
  locucion: { es: "locucion", en: "voice-over" },
  conduccion: { es: "conduccion", en: "hosting" },
  marcas: { es: "marcas", en: "brands" },
  sobreMi: { es: "sobre-mi", en: "about" },
  portfolio: { es: "portfolio", en: "portfolio" },
  contacto: { es: "creemos-juntos", en: "lets-create" },
  cotizarMarca: { es: "cotizar-marca", en: "brand-quote" },
  cursos: { es: "cursos", en: "courses" },
  noticias: { es: "noticias", en: "news" },
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Routes that are a section of the landing rather than a page: their slug is the section's anchor. */
export const ON_HOME: readonly RouteKey[] = ["sobreMi"];

/** Old first segments that now live elsewhere: the proxy sends them on for good. */
export const MOVED: Record<string, RouteKey> = { "voces-escritas": "noticias", writing: "noticias" };

/** The second segment of a news section page, in each language: /noticias/seccion/x, /en/news/section/x. */
export const SECTION_SEG = { es: "seccion", en: "section" } as const;

/** The anchor id of a landing section in a language, e.g. anchorId("en", "sobreMi") → "about". */
export const anchorId = (lang: Lang, key: RouteKey) => ROUTES[key][lang];

const KEYS = Object.keys(ROUTES) as RouteKey[];

/** Public path for a route in a language, e.g. href("en", "periodismo") → "/en/journalism". */
export function href(lang: Lang, key: RouteKey, rest?: string): string {
  if (ON_HOME.includes(key)) return `${href(lang, "home")}#${anchorId(lang, key)}`;
  // A news section's sub-path is translated too, so a link rebuilt in the other language still lands.
  if (key === "noticias" && rest) rest = rest.replace(/^(seccion|section)\//, `${SECTION_SEG[lang]}/`);
  const parts = [lang === "en" ? "en" : "", ROUTES[key][lang], rest ?? ""].filter(Boolean);
  return `/${parts.join("/")}`;
}

/** Route key for a first path segment written in either language. */
export function keyForSegment(segment: string): RouteKey | null {
  return KEYS.find((k) => ROUTES[k].es === segment || ROUTES[k].en === segment) ?? null;
}

/**
 * Reads any path the site can produce, public or internal (/en/journalism, /en/periodismo, /es/periodismo, /periodismo)
 * and returns where it points, so links can be rebuilt in the other language.
 */
export function parsePath(pathname: string): { lang: Lang; key: RouteKey | null; rest: string } {
  const segs = pathname.split("/").filter(Boolean);
  let lang: Lang = "es";
  if (segs[0] && isLang(segs[0])) lang = segs.shift() as Lang;
  const first = segs.shift() ?? "";
  const key = first === "" ? "home" : keyForSegment(first);
  return { lang, key, rest: segs.join("/") };
}

export const HTML_LANG: Record<Lang, string> = { es: "es-AR", en: "en" };
export const OG_LOCALE: Record<Lang, string> = { es: "es_AR", en: "en_US" };

/** A news section's page, e.g. sectionHref("en", "articulos") → "/en/news/section/articulos". */
export const sectionHref = (lang: Lang, slug: string) => href(lang, "noticias", `${SECTION_SEG[lang]}/${slug}`);
