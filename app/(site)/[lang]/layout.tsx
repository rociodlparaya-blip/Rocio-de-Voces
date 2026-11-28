import type { Viewport } from "next";
import { Bricolage_Grotesque, Newsreader, Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { SanityLive } from "@/sanity/lib/live";
import { AudioProvider } from "../../components/audio";
import { SiteFooter, whatsappOf } from "../../components/blocks";
import { SiteHeader, type NavEntry } from "../../components/header";
import { WhatsAppFlotante } from "../../components/whatsapp-flotante";
import { getAreas, getFlags, getSettings, sortAreas } from "../../content/data";
import { metadataBase } from "../../content/meta";
import { tr } from "../../content/text";
import { ui } from "../../content/ui";
import { href, HTML_LANG, isLang, LOCALES, type RouteKey } from "../../i18n";
import "../../globals.css";
import "../../subpaginas.css";

// Newsreader was drawn for reading news on screen; its display optical size carries the headlines,
// and its italic is her voice. Schibsted Grotesk was drawn for a media group's newsrooms; it sets everything plain.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

// Bricolage Grotesque ExtraBold sets the poster-size titles: a grotesque with a hand-cut, spoken
// character. Its optical-size axis tightens the drawing at headline sizes; its width axis gives the
// condensed cut of the name on the cover.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

// Every page is built from published content: the whole site must come out static, and an
// unknown address waits for its render so it can answer with a real 404.
export const ensureStatic = "navigation";

export const metadata = { metadataBase };

export const viewport: Viewport = {
  themeColor: "#fffcf5",
};

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [settings, flags, areas] = await Promise.all([getSettings(), getFlags(), getAreas()]);
  const t = { nav: ui[lang].nav, parts: ui[lang].about.parts };
  const sorted = sortAreas(areas);

  const about = t.parts;
  const sobre = href(lang, "sobreMi");
  const areaItems = sorted
    .filter((a) => a.key !== "marcas")
    .map((a) => ({ key: a.key as RouteKey, label: tr(a.concept, lang), href: href(lang, a.key as RouteKey) }));

  // The order of her brief (24/11): Marcas, Cursos y formaciones, Trabajos, Sobre mí and, set
  // slightly apart, the news portal.
  const items: NavEntry[] = [
    { label: t.nav.marcas, href: href(lang, "marcas"), keys: ["marcas", "cotizarMarca"] },
    { label: t.nav.cursos, href: href(lang, "cursos"), keys: ["cursos"] },
    {
      label: t.nav.trabajos,
      keys: ["portfolio", "voces", "periodismo", "locucion", "conduccion"],
      children: [
        { label: t.nav.portfolio, href: href(lang, "portfolio"), keys: ["portfolio"] },
        {
          label: t.nav.voces,
          href: href(lang, "voces"),
          keys: ["voces", "periodismo", "locucion", "conduccion"],
          children: areaItems.map((a) => ({ label: a.label, href: a.href, keys: [a.key] })),
        },
      ],
    },
    {
      label: t.nav.sobreMi,
      keys: [],
      children: [
        { label: about.who, href: `${sobre}-quien`, keys: [] },
        { label: about.view, href: `${sobre}-mirada`, keys: [] },
        { label: about.path, href: `${sobre}-recorrido`, keys: [] },
      ],
    },
    ...(flags.posts
      ? [{ label: t.nav.noticiasPortal, href: href(lang, "noticias"), keys: ["noticias" as const], destacado: true }]
      : []),
  ];
  const wa = whatsappOf(settings, lang);

  return (
    <html lang={HTML_LANG[lang]} className={`${newsreader.variable} ${schibsted.variable} ${bricolage.variable} antialiased`}>
      <body>
        <AudioProvider>
          <SiteHeader lang={lang} items={items} />
          <main id="contenido">{children}</main>
          <SiteFooter lang={lang} settings={settings} areas={sorted} flags={flags} />
          {wa && <WhatsAppFlotante url={wa.url} label={lang === "es" ? "Escribime por WhatsApp" : "Message me on WhatsApp"} />}
        </AudioProvider>
        <SanityLive includeDrafts={false} />
      </body>
    </html>
  );
}
