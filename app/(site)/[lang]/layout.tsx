import type { Viewport } from "next";
import { Bricolage_Grotesque, Newsreader, Schibsted_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { SanityLive } from "@/sanity/lib/live";
import { AudioProvider } from "../../components/audio";
import { SiteFooter } from "../../components/blocks";
import { SiteHeader } from "../../components/header";
import { getAreas, getFlags, getSettings, sortAreas } from "../../content/data";
import { metadataBase } from "../../content/meta";
import { tr } from "../../content/text";
import { ui } from "../../content/ui";
import { HTML_LANG, isLang, LOCALES, type RouteKey } from "../../i18n";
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
  const t = ui[lang].nav;
  const sorted = sortAreas(areas);

  // Courses and news join the menu; news sits right after her voices.
  const items: { key: RouteKey; label: string }[] = [
    { key: "voces", label: t.voces },
    ...(flags.posts ? [{ key: "noticias" as const, label: t.noticias }] : []),
    { key: "marcas", label: t.marcas },
    { key: "portfolio", label: t.portfolio },
    { key: "sobreMi", label: t.sobreMi },
    { key: "cursos", label: t.cursos },
  ];
  const areaItems = sorted
    .filter((a) => a.key !== "marcas")
    .map((a) => ({ key: a.key as RouteKey, label: tr(a.concept, lang) }));

  return (
    <html lang={HTML_LANG[lang]} className={`${newsreader.variable} ${schibsted.variable} ${bricolage.variable} antialiased`}>
      <body>
        <AudioProvider>
          <SiteHeader lang={lang} items={items} areas={areaItems} />
          <main id="contenido">{children}</main>
          <SiteFooter lang={lang} settings={settings} areas={sorted} flags={flags} />
        </AudioProvider>
        <SanityLive includeDrafts={false} />
      </body>
    </html>
  );
}
