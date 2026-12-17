import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { imageUrl } from "@/sanity/lib/image";
import { AlAire } from "../../components/al-aire";
import { Carta } from "../../components/carta";
import { Carteles } from "../../components/carteles";
import { ContactBand, Isotipo } from "../../components/blocks";
import { CursosHome } from "../../components/cursos-home";
import { EnEscena } from "../../components/en-escena";
import { Facetas } from "../../components/facetas";
import { HeroVideo } from "../../components/hero-video";
import { InstagramPanel } from "../../components/instagram-stats";
import { WorkTile } from "../../components/media";
import { NewsHome } from "../../components/news";
import { ArrowIcon, ArrowRightIcon } from "../../components/icons";
import { SanityImg } from "../../components/sanity-image";
import { SobreMi } from "../../components/sobre-mi";
import { Titulo } from "../../components/titulo";
import { Visor } from "../../components/visor";
import { iconoDe, Picto, VocesHome } from "../../components/voces-home";
import {
  brandStats,
  getAbout,
  getAreas,
  getDemos,
  getFeaturedWorks,
  getInstagram,
  getOffers,
  getPosts,
  getSettings,
  sortAreas,
} from "../../content/data";
import { pageMeta } from "../../content/meta";
import { portadaCapas } from "../../content/portada-capas";
import { paragraphs, tr } from "../../content/text";
import { ui } from "../../content/ui";
import { isVisual, toItem } from "../../content/work";
import { href, isLang, type RouteKey } from "../../i18n";

/** Her bust cut out of the cover photo (public/media/portada/figura-hero.webp.json has its origin). */
const HERO_FIGURA = "/media/portada/figura-hero.webp";
/** Her in a TV studio beside the forecast screen: the photo in the viewfinder of the presentation. */
const SOY_FOTO = "/media/rocio-estudio-pronostico.webp";
/** The voice wave between her mouth and the title: bar heights from her outwards, opening as it travels. */

type Voz = { word: string; to: string };

/** The statement with each way of communicating it names turned into a link to that voice. */
function conVoces(text: string, voces: Voz[]) {
  const esc = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${voces.map((v) => esc(v.word)).join("|")})`, "giu");
  return text.split(re).map((part, i) => {
    const voz = voces.find((v) => v.word.toLocaleLowerCase() === part.toLocaleLowerCase());
    return voz ? (
      <Link key={i} href={voz.to}>
        {part}
      </Link>
    ) : (
      part
    );
  });
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta({ lang, key: "home", settings: await getSettings() });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [settings, areaDocs, featured, demoWorks, about, posts, instagram, offers] =
    await Promise.all([
      getSettings(),
      getAreas(),
      getFeaturedWorks(),
      getDemos(),
      getAbout(),
      getPosts(),
      getInstagram(),
      getOffers(),
    ]);
  const areas = sortAreas(areaDocs);
  const marcas = areas.find((a) => a.key === "marcas");

  const ig = brandStats(
    marcas,
    instagram ?? {
      username: "rociodevoces",
      followers: 29600,
      posts: 551,
      reach: 276900,
      views: 665700,
      accountsEngaged: 27000,
      interactions: 12500,
      reelViews: 47300,
      engagement: 2.7,
      countries: [
        { key: "AR", share: 0.797 },
        { key: "US", share: 0.05 },
        { key: "ES", share: 0.027 },
        { key: "MX", share: 0.014 },
      ],
      cities: [],
      ages: [
        { key: "18-24", share: 0.099 },
        { key: "25-34", share: 0.203 },
        { key: "35-44", share: 0.213 },
        { key: "45-54", share: 0.217 },
        { key: "55-64", share: 0.156 },
        { key: "65+", share: 0.112 },
      ],
      gender: { female: 0.552, male: 0.448 },
      periodDays: 30,
      syncedAt: "2026-11-08T10:00:00Z",
    },
  );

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
  const intro = opening?.match(/^([^.!]{4,40}[.!])\s+([\s\S]+)$/);
  const presentaTitle = intro ? intro[1] : null;
  const statement = intro ? intro[2] : opening;
  // The paragraphs after the statement: the last one is her welcome, set as a signature line.
  const firma = rest.length > 1 ? rest[rest.length - 1] : null;
  const cuerpo = firma ? rest.slice(0, -1) : rest;
  const facetaHrefs = {
    periodismo: href(lang, "periodismo"),
    locucion: href(lang, "locucion"),
    entrevistas: href(lang, "conduccion"),
    conduccion: href(lang, "conduccion"),
    contenido: href(lang, "marcas"),
  };
  const voces: Voz[] = [
    { word: t.home.facets.periodismo, to: href(lang, "periodismo") },
    { word: t.home.facets.locucion, to: href(lang, "locucion") },
    { word: t.home.facets.entrevistas, to: href(lang, "conduccion") },
    { word: t.home.facets.conduccion, to: href(lang, "conduccion") },
    { word: t.home.facets.contenido, to: href(lang, "marcas") },
  ];
  const mediaKit =
    marcas?.mediaKitUrl ??
    settings?.socials?.find((s) => s.platform === "mediakit")?.url;

  // Her cut-out exists for one photo only; any other cover, a crop or a loop shows inside the arch.
  const hero = settings?.heroImage;
  const crop = hero?.crop;
  const cutout =
    hero?.asset?._ref === portadaCapas.asset &&
    !settings?.heroVideoUrl &&
    (!crop || crop.top + crop.bottom + crop.left + crop.right === 0);
  // The tagline by sentences: the last one carries the hand-drawn stroke.
  const tagline = tr(settings?.tagline, lang);
  const frases = tagline.match(/[^.!?]+[.!?]+/g)?.map((f) => f.trim()) ?? [tagline];

  return (
    <>
      <section
        className="hero-escena relative flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-between overflow-hidden border-b border-[var(--rule)]"
        aria-labelledby="hero-title"
      >
        {/* Grano de película sobre el fondo, y el telón que abre la escena al llegar */}
        <svg className="hero-grano" aria-hidden="true" focusable="false">
          <filter id="hero-grano">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-grano)" />
        </svg>
        <span className="hero-telon hero-telon--arriba" aria-hidden="true" />
        <span className="hero-telon hero-telon--abajo" aria-hidden="true" />

        {/* Portada centrada: el nombre a tamaño cartel; ella, recortada, sale de un arco a la derecha */}
        <div className="hero">
          <div className="hero-lockup">
            <h1 id="hero-title" className="hero-title">
              <span className="hero-word hero-word--rocio">Rocío</span>{" "}
              <span className="hero-word hero-word--de">De</span>{" "}
              <span className="hero-word hero-word--voces">Voces</span>
            </h1>

            <div className="hero-figure">
              <div className="hero-figure-box">
                {cutout ? (
                  <>
                    {/* Su voz: una onda de audio que sale de su boca y llega hasta el título */}
                    <span className="hero-ella">
                      <span className="hero-ella-caja">
                        <Image
                        src={HERO_FIGURA}
                        alt={tr(settings?.heroImageAlt, lang)}
                        fill
                        sizes="(max-width: 700px) 42vw, 320px"
                          preload
                        />
                      </span>
                    </span>
                  </>
                ) : (
                  <div className="hero-arco hero-arco--foto">
                    {hero && (
                      <SanityImg
                        image={hero}
                        alt={tr(settings?.heroImageAlt, lang)}
                        sizes="(max-width: 700px) 42vw, 300px"
                        fill
                        preload
                      />
                    )}
                    {settings?.heroVideoUrl && (
                      <HeroVideo
                        src={settings.heroVideoUrl}
                        poster={
                          hero ? imageUrl(hero).width(800).url() : undefined
                        }
                      />
                    )}
                  </div>
                )}
              </div>
            </div>

            <p className="hero-tagline">
              {frases.map((f, i) =>
                i > 0 && i === frases.length - 1 ? (
                  <em key={f} className="hero-mark">
                    {f}
                    <svg
                      viewBox="0 0 300 22"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M5 13 C 38 4, 74 19, 118 10 S 196 5, 232 13 S 282 15, 296 8" />
                    </svg>
                  </em>
                ) : (
                  <span key={f}>{f} </span>
                ),
              )}
            </p>
          </div>

          {areas.length > 0 && (
            <ul aria-label={t.nav.voces} className="hero-areas">
              {areas.map((a) => (
                <li key={a.key}>
                  <Link href={href(lang, a.key as RouteKey)}>
                    {tr(a.concept, lang)}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="hero-actions">
            <Link className="pill pill--primary" href={href(lang, "contacto")}>
              {t.home.write}
              <ArrowRightIcon />
            </Link>
            <Link className="pill" href={href(lang, "sobreMi")}>
              {t.home.more}
            </Link>
          </div>
        </div>

        {/* Cinta de oficios al pie de la portada */}
        <AlAire label={t.home.onAir} names={t.home.roles} labels={t.player} />
      </section>

      {/* Presentación: su nombre a tamaño cartel, la frase que se entinta al leerla y su carta de presentación */}
      <section className="soy" aria-labelledby="soy-title">
        <div className="soy-cabeza">
          <h2 id="soy-title" className={presentaTitle ? "titulo soy-title" : "sr-only"}>
            {presentaTitle ? <Titulo text={presentaTitle} /> : t.home.presentationLabel}
          </h2>
          {/* The RA of her Instagram picture beside her name, as her profile shows it there, so
              whoever arrives from Instagram knows the place at once. */}
          <a
            className="soy-perfil"
            href={`https://www.instagram.com/${instagram?.username ?? "rociodevoces"}/`}
            target="_blank"
            rel="noreferrer"
          >
            <Isotipo className="isotipo soy-perfil-isotipo" sizes="(max-width: 600px) 52px, 96px" />
            <span>@{instagram?.username ?? "rociodevoces"}</span>
          </a>
        </div>
        <div className="soy-cuerpo">
          <div className="soy-texto">
            {statement && (
              <p className="soy-statement">
                <span className="soy-tinta">{conVoces(statement, voces)}</span>
              </p>
            )}
            <Facetas label={t.home.facetsLabel} names={t.home.facets} hrefs={facetaHrefs} />
          </div>
          {/* Su presentación en dos globos que salen de la foto: lo que une su trabajo y su bienvenida */}
          <Carta
            globos={[
              ...(cuerpo.length > 0 ? [{ key: "trabajo" as const, text: cuerpo }] : []),
              ...(firma ? [{ key: "bienvenida" as const, text: [firma] }] : []),
            ]}
          >
            <Visor className="soy-foto">
              <Image
                src={SOY_FOTO}
                alt={t.home.studioPhotoAlt}
                sizes="(max-width: 600px) 92vw, 46vw"
                fill
              />
            </Visor>
          </Carta>
        </div>
      </section>

      {/* Her Instagram numbers right after she introduces herself. */}
      {ig && (
        <section className="block" aria-label="Instagram">
          <InstagramPanel stats={ig} lang={lang} />
        </section>
      )}

      {reel.length > 0 && (
        <Carteles
          id="reel-title"
          title={t.home.reelTitle}
          lede={t.home.reelLede}
          allHref={href(lang, "portfolio")}
          allLabel={t.home.reelAll}
          carteles={reel.map((item) => ({
            item,
            // What she offers in the trade of the piece: the first lines of that voice.
            puntos: (areas.find((a) => a.key === item.area)?.services ?? [])
              .slice(0, 3)
              .map((s) => tr(s, lang)),
          }))}
          labels={t.player}
          ctaHref={href(lang, "contacto")}
          ctaLabel={t.home.write}
          imprint={`Imp. @${instagram?.username ?? "rociodevoces"}`}
        />
      )}

      <VocesHome
        lang={lang}
        areas={areas.filter((a) => a.key !== "marcas")}
        demos={demoWorks}
      />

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
          {/* Her on stage behind the pitch, fading into the night field. */}
          <div className="brands-fondo" aria-hidden="true">
            <Image src="/media/rocio-escenario.jpg" alt="" sizes="(max-width: 900px) 100vw, 60vw" fill />
          </div>
          <div className="brands-lado">
            <div className="brands-copy">
              <h2 id="brands-title" className="titulo">
                <Titulo text={t.home.brandsTitle} />
              </h2>
              <p className="lede">{tr(marcas.intro, lang)}</p>
              <div className="actions">
                <Link className="pill pill--primary" href={href(lang, "marcas")}>
                  {t.home.brandsCta}
                  <ArrowRightIcon />
                </Link>
                {mediaKit && (
                  <a
                    className="pill"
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
            <ul className="brands-oficios">
              {(marcas.services ?? []).map((s) => (
                <li key={tr(s, "es")}>
                  <span className="voz-oficio-icono">
                    <Picto name={iconoDe(tr(s, lang))} />
                  </span>
                  {tr(s, lang)}
                </li>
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
            </div>
          )}
        </section>
      )}

      <ContactBand lang={lang} settings={settings} />

      <EnEscena selector=".soy-title, .soy-texto, .soy-carta, .facetas, .carteles-head, .carteles-hoja, .news-home-head, .noti-hoja, .noti-lado, .sobre-cabeza, .sm-rotulo, .sm-retrato, .sm-quien-texto, .sm-datos > div, .sm-cita, .sm-fotos, .sm-ideas > li, .sm-parada, .sm-tambien, .sm-sigue, .cursos-head, .curso-t, .brands-copy, .brands-piezas > *, .brands-lado > :not(.brands-copy), .ig-head, .ig-cell, .contact-top, .contacto-mail, .contacto-tipos" />
    </>
  );
}