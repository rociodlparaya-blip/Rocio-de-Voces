import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { imageUrl } from "@/sanity/lib/image";
import { AlAire } from "../../components/al-aire";
import { Cine } from "../../components/cine";
import { ContactBand } from "../../components/blocks";
import { CursosHome } from "../../components/cursos-home";
import { EnEscena } from "../../components/en-escena";
import { Encuadre } from "../../components/encuadre";
import { Facetas } from "../../components/facetas";
import { Figura } from "../../components/figura";
import { HeroVideo } from "../../components/hero-video";
import { InstagramPanel } from "../../components/instagram-stats";
import { WorkTile } from "../../components/media";
import { NewsHome } from "../../components/news";
import { ArrowIcon, ArrowRightIcon } from "../../components/icons";
import { PortadaCapas } from "../../components/portada-capas";
import { PortadaContorno } from "../../components/portada-contorno";
import { SanityImg } from "../../components/sanity-image";
import { SobreMi } from "../../components/sobre-mi";
import { VocesHome } from "../../components/voces-home";
import {
  brandStats,
  getAbout,
  getAreas,
  getDemos,
  getFeaturedWorks,
  getInstagram,
  getOffers,
  getOutlets,
  getPosts,
  getSettings,
  sortAreas,
} from "../../content/data";
import { pageMeta } from "../../content/meta";
import { portadaCapas } from "../../content/portada-capas";
import { rasgadoBorde, rasgadoEsquina } from "../../content/rasgado";
import { paragraphs, tr } from "../../content/text";
import { ui } from "../../content/ui";
import { isVisual, toItem } from "../../content/work";
import { href, isLang, type RouteKey } from "../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta({ lang, key: "home", settings: await getSettings() });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [settings, areaDocs, featured, demoWorks, outlets, about, posts, instagram, offers] =
    await Promise.all([
      getSettings(),
      getAreas(),
      getFeaturedWorks(),
      getDemos(),
      getOutlets(),
      getAbout(),
      getPosts(),
      getInstagram(),
      getOffers(),
    ]);
  const areas = sortAreas(areaDocs);
  const marcas = areas.find((a) => a.key === "marcas");
  // Her Instagram numbers, synced daily, replace the ones typed in the panel.
  const ig = brandStats(marcas, instagram ?? { username: "rociodevoces", followers: 29600, posts: 551, reach: 276900, views: 665700, accountsEngaged: 27000, interactions: 12500, reelViews: 47300, engagement: 2.7, countries: [{ key: "AR", share: 0.797 }, { key: "US", share: 0.05 }, { key: "ES", share: 0.027 }, { key: "MX", share: 0.014 }], cities: [], ages: [{ key: "18-24", share: 0.099 }, { key: "25-34", share: 0.203 }, { key: "35-44", share: 0.213 }, { key: "45-54", share: 0.217 }, { key: "55-64", share: 0.156 }, { key: "65+", share: 0.112 }], gender: { female: 0.552, male: 0.448 }, periodDays: 30, syncedAt: "2026-11-08T10:00:00Z" });
  // A piece shown as an area's proof in "Mis voces" is not repeated in the reel above it.
  // Pieces she chose for the brands section are also kept out of it.
  const brandPieces = (marcas?.pieces ?? [])
    .filter(Boolean)
    .map((w) => toItem(w, lang))
    .filter(isVisual)
    .slice(0, 3);
  const proofIds = new Set(
    [
      ...areas.map((a) => a.highlight?.work?._id),
      ...brandPieces.map((p) => p.id),
    ].filter(Boolean),
  );
  const proofUrls = new Set(areas.map((a) => a.highlight?.url).filter(Boolean));
  const reel = featured
    .filter(
      (w) =>
        !proofIds.has(w._id) &&
        !(w.url && proofUrls.has(w.url)) &&
        !(w.youtubeUrl && proofUrls.has(w.youtubeUrl)),
    )
    .map((w) => toItem(w, lang))
    .filter(isVisual);
  const [opening, ...rest] = paragraphs(settings?.presentation, lang);
  // Her presentation opens "Soy Rocío Araya." — that first short sentence is the section's title.
  const intro = opening?.match(/^([^.!]{4,40}[.!])\s+([\s\S]+)$/);
  const presentaTitle = intro ? intro[1] : null;
  const statement = intro ? intro[2] : opening;
  const mediaKit =
    marcas?.mediaKitUrl ??
    settings?.socials?.find((s) => s.platform === "mediakit")?.url;
  // The depth layers were cut from one photo; any other cover, a crop or a loop shows the still photo.
  const hero = settings?.heroImage;
  const crop = hero?.crop;
  const layered =
    hero?.asset?._ref === portadaCapas.asset &&
    !settings?.heroVideoUrl &&
    (!crop || crop.top + crop.bottom + crop.left + crop.right === 0);

  const tearStyle = {
    "--tear-photo": rasgadoEsquina.photo,
    "--tear-fringe": rasgadoEsquina.fringe,
    "--tear-photo-phone": rasgadoBorde.photo,
    "--tear-fringe-phone": rasgadoBorde.fringe,
  } as CSSProperties;

  return (
    <>
      <section
        className={layered ? "portada portada--capas" : "portada"}
        aria-labelledby="hero-title"
        style={tearStyle}
      >
        {/* The cover is a magazine cover with its top-left corner torn off; the brand sits on the
            page underneath. Shadow, then the paper's white core, then the photo, all cut by the tear. */}
        <div className="portada-hoja">
          <div
            className="portada-sombra portada-sombra--amplia"
            aria-hidden="true"
          >
            <div />
          </div>
          <div className="portada-sombra" aria-hidden="true">
            <div />
          </div>
          <div className="portada-fleco" aria-hidden="true" />
          <div className="portada-photo">
            {layered && settings?.heroImage ? (
              <PortadaCapas
                focal={{
                  x: settings.heroImage.hotspot?.x ?? 0.5,
                  y: settings.heroImage.hotspot?.y ?? 0.3,
                }}
                base={
                  <SanityImg
                    image={settings.heroImage}
                    alt={tr(settings.heroImageAlt, lang)}
                    sizes="(orientation: portrait) 150vw, 104vw"
                    fill
                    preload
                  />
                }
                outline={<PortadaContorno />}
              />
            ) : (
              settings?.heroImage && (
                <SanityImg
                  image={settings.heroImage}
                  alt={tr(settings.heroImageAlt, lang)}
                  sizes="100vw"
                  fill
                  preload
                />
              )
            )}
            {settings?.heroVideoUrl && (
              <HeroVideo
                src={settings.heroVideoUrl}
                poster={
                  settings.heroImage
                    ? imageUrl(settings.heroImage).width(1600).url()
                    : undefined
                }
              />
            )}
          </div>
        </div>
        <div className="zocalo">
          <div className="zocalo-name">
            <h1 id="hero-title">
              Rocío <em>de</em> Voces
            </h1>
            <p className="zocalo-tagline">{tr(settings?.tagline, lang)}</p>
          </div>
          <nav className="zocalo-concepts" aria-label={t.nav.voces}>
            <ul>
              {areas.map((a) => (
                <li key={a.key}>
                  <Link href={href(lang, a.key as RouteKey)}>
                    {tr(a.concept, lang)}
                    <ArrowRightIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {outlets.length > 0 && (
          <AlAire
            label={t.home.onAir}
            names={outlets.map((o) => o.name)}
            labels={t.player}
          />
        )}
      </section>

      <Encuadre className="presenta" labelledBy="presenta-title">
        <div className="presenta-copy">
          <h2
            id="presenta-title"
            className={presentaTitle ? "presenta-title" : "sr-only"}
          >
            {presentaTitle ?? t.home.presentationLabel}
          </h2>
          {statement && <p className="statement">{statement}</p>}
          <Facetas
            label={t.home.facetsLabel}
            names={t.home.facets}
            hrefs={{
              periodismo: href(lang, "periodismo"),
              locucion: href(lang, "locucion"),
              entrevistas: href(lang, "conduccion"),
              conduccion: href(lang, "conduccion"),
              contenido: href(lang, "marcas"),
            }}
          />
          {rest.map((p) => (
            <p key={p} className="presenta-body">
              {p}
            </p>
          ))}
          <div className="actions">
            <Link className="btn btn--primary" href={href(lang, "contacto")}>
              {t.home.write}
            </Link>
            <Link className="btn" href={href(lang, "sobreMi")}>
              {t.home.more}
            </Link>
          </div>
        </div>
        {settings?.presentationImage && (
          <figure className="presenta-media">
            <SanityImg
              image={settings.presentationImage}
              alt={tr(settings.presentationImageAlt, lang)}
              sizes="(max-width: 900px) 92vw, 36vw"
              fill
            />
            <Figura forma="circulo" color="lima" className="fig fig-presenta-circulo" />
            <Figura forma="estallido" color="rosa" className="fig fig-presenta-estallido" />
          </figure>
        )}
      </Encuadre>

      {reel.length > 0 && (
        <Cine
          id="reel-title"
          title={t.home.reelTitle}
          lede={t.home.reelLede}
          allHref={href(lang, "portfolio")}
          allLabel={t.home.reelAll}
          items={reel}
          labels={t.player}
          prev={t.home.prev}
          next={t.home.next}
          pieceLabel={t.home.piece}
          ofLabel={t.home.of}
        />
      )}

      <VocesHome
        lang={lang}
        areas={areas.filter((a) => a.key !== "marcas")}
        demos={demoWorks}
      />

      {/* Her latest stories, once she has published one. */}
      <NewsHome posts={posts} lang={lang} />

      <SobreMi lang={lang} about={about} settings={settings} />

      <CursosHome lang={lang} offers={offers} />

      {marcas && (
        <section
          className={
            brandPieces.length > 0
              ? "block brands brands--piezas"
              : "block brands"
          }
          aria-labelledby="brands-title"
        >
          <div className="brands-lado">
            <div className="brands-copy">
              <h2 id="brands-title">{t.home.brandsTitle}</h2>
              <p className="lede">{tr(marcas.intro, lang)}</p>
              <div className="actions">
                <Link className="btn btn--primary" href={href(lang, "marcas")}>
                  {t.home.brandsCta}
                </Link>
                {mediaKit && (
                  <a
                    className="btn"
                    href={mediaKit}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.home.mediaKit}
                    <ArrowIcon />
                  </a>
                )}
              </div>
            </div>
            {!ig && (marcas.metrics ?? []).length > 0 && (
              <ul className="metrics brands-metrics">
                {(marcas.metrics ?? []).map((m, i) => (
                  <li key={i}>
                    <strong className="tnum">{m.value}</strong>
                    <span>
                      {[tr(m.label, lang), tr(m.period, lang)]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <ul className="serif-list brands-list">
              {(marcas.services ?? []).map((s) => (
                <li key={tr(s, "es")}>{tr(s, lang)}</li>
              ))}
            </ul>
          </div>
          {brandPieces.length > 0 && (
            <div className="brands-piezas" data-count={brandPieces.length}>
              {brandPieces.map((p) => (
                <WorkTile
                  key={p.id}
                  item={p}
                  labels={t.player}
                  sizes="(max-width: 600px) 46vw, (max-width: 900px) 44vw, 26vw"
                />
              ))}
              <Figura forma="estallido" color="lima" className="fig fig-marcas-estallido" />
              <Figura forma="medio" color="rosa" className="fig fig-marcas-medio" />
            </div>
          )}
          {ig && <InstagramPanel stats={ig} lang={lang} />}
        </section>
      )}

      <ContactBand lang={lang} settings={settings} />

      {/* The chapters after Mis voces come on screen in its language: headings sharpen, the rest
          rises, pictures open like a cut. */}
      <EnEscena selector=".fig, .news-home-head, .nb-cell, .sobre-portrait, .sobre-title, .sobre-texto, .ficha, .recorrido, .cursos-head, .curso-card, .brands-copy, .brands-piezas > *, .brands-lado > :not(.brands-copy), .ig-head, .ig-cell, .contact-top, .contacto-types-wrap, .contacto-direct-box, .contacto .email, .contact-actions" />
    </>
  );
}
