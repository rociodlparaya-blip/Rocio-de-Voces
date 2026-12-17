import Image from "next/image";
import Link from "next/link";
import type { Area, AreaKey, InstagramStats, Outlet, Settings, VoiceCategory, Work } from "@/sanity/lib/types";
import { toDemos } from "../content/data";
import { paragraphs, splitTitle, tr, youtubeId } from "../content/text";
import { ui } from "../content/ui";
import { isVisual, toItem } from "../content/work";
import { href, type Lang, type RouteKey } from "../i18n";
import { ContactBand, SocialList } from "./blocks";
import { DemoList } from "./demos";
import { EnEscena } from "./en-escena";
import { InstagramPanel } from "./instagram-stats";
import { ArrowIcon, ArrowRightIcon, PlayIcon } from "./icons";
import { WorkTile, YoutubeSolo } from "./media";
import { SanityImg } from "./sanity-image";
import { Titulo } from "./titulo";
import { iconoDe, Picto, SELLOS } from "./voces-home";

const CATEGORY_ORDER: (VoiceCategory | "sin")[] = ["comercial", "institucional", "narracion", "otros", "sin"];

/** Where a medium, brand or event shows when she has not said: by what it is. */
const outletArea = (o: Outlet): AreaKey =>
  o.area ?? (o.kind === "evento" ? "conduccion" : o.kind === "marca" ? "marcas" : "periodismo");

/**
 * The page of one area, in the language of the landing: the voice named at poster size on its own
 * field of colour with one proof beside it (her photo, or her demos ready to play), who she worked
 * with as one loud line, what she does as drawn rows next to a sheet that says who it is for, the
 * featured piece playing by itself, every piece of work of the area, the other voices as three
 * fields, and the way to hire her for exactly this.
 */
export function AreaView({
  lang,
  area,
  works,
  areas,
  outlets = [],
  settings,
  instagram: ig = null,
}: {
  lang: Lang;
  area: Area;
  works: Work[];
  areas: Area[];
  outlets?: Outlet[];
  settings: Settings | null;
  /** Marcas: her Instagram numbers, when filled in and switched on. */
  instagram?: InstagramStats | null;
}) {
  const t = ui[lang];
  const key: AreaKey = area.key;
  const services = (area.services ?? []).map((s) => tr(s, lang)).filter(Boolean);
  const demoWorks = works.filter((w) => w.format === "audio" && w.audioUrl);
  // Brands quote through their own one-question-at-a-time form; the other voices use the main one.
  const hireHref = key === "marcas" ? href(lang, "cotizarMarca") : `${href(lang, "contacto")}?tipo=${key}`;
  const highlight = area.highlight?.title?.es ? area.highlight : null;
  const featured = highlight?.work ? toItem(highlight.work, lang) : null;
  const soloId = youtubeId(highlight?.video);
  // A piece already shown in the header photo or the highlight is not listed again below.
  const shown = new Set([area.image?.asset?._ref, highlight?.image?.asset?._ref].filter(Boolean));
  const items = works
    .filter(
      (w) =>
        w._id !== highlight?.work?._id &&
        !(w.image?.asset?._ref && shown.has(w.image.asset._ref)) &&
        !(highlight?.url && w.url === highlight.url) &&
        !(soloId && youtubeId(w.youtubeUrl) === soloId),
    )
    .map((w) => toItem(w, lang))
    .filter(isVisual);
  const player = { play: t.player.play, pause: t.player.pause, seek: t.player.seek };
  const intro = paragraphs(area.intro, lang);
  const [lead, rest] = splitTitle(tr(area.title, lang), tr(area.concept, lang));
  // The word on the band and the rest in her italic. A title that does not open with the concept
  // (Marcas y creación de contenido) gives its first word to the band.
  const cut = rest ? -1 : lead.indexOf(" ");
  const marca = cut > 0 ? lead.slice(0, cut) : lead;
  const resto = cut > 0 ? lead.slice(cut + 1) : rest;
  const sello = SELLOS[key]?.[lang];
  const audience = tr(area.audience, lang);
  const languages = tr(area.languages, lang);
  const equipment = paragraphs(area.equipment, lang);

  const byCategory = CATEGORY_ORDER.map((c) => ({
    c,
    demos: toDemos(
      demoWorks.filter((w) => (c === "sin" ? !w.voiceCategory : w.voiceCategory === c)),
      lang,
    ),
  })).filter((g) => g.demos.length > 0);

  const con = outlets.filter((o) => outletArea(o) === key);
  const conKinds = new Set(con.map((o) => o.kind ?? "medio"));
  const conTitle = conKinds.size === 1 ? t.area.with[[...conKinds][0] as "medio" | "marca" | "evento"] : t.area.with.all;

  const others = areas.filter((a) => a.key !== key);

  return (
    <div className="ar" data-area={key}>
      <header className="ar-portada" data-prueba={area.image ? "foto" : byCategory.length > 0 ? "demos" : "fondo"}>
        {/* Marcas has no photo of its own: her on stage stands behind the right half, as on the landing. */}
        {!area.image && byCategory.length === 0 && (
          <div className="ar-fondo" aria-hidden="true">
            <Image src="/media/rocio-escenario.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 60vw" preload />
          </div>
        )}
        <div className="ar-portada-in">
          <div className="ar-cabeza">
            <h1 className="ar-titulo" style={{ "--n": marca.length } as React.CSSProperties}>
              <span className="ar-marca">{marca}</span>
              {resto && <em>{resto}</em>}
            </h1>
            <p className="ar-sello">
              <span>ES · EN</span>
              {sello && <span>{sello}</span>}
            </p>
            {intro.map((p) => (
              <p key={p} className="ar-intro">
                {p}
              </p>
            ))}
            <div className="ar-acciones">
              <Link className="pill pill--primary" href={hireHref}>
                {t.area.hire}
                <ArrowRightIcon />
              </Link>
              {items.length > 0 && (
                <a className="pill" href="#trabajos">
                  {t.area.seeWork}
                </a>
              )}
              {key === "marcas" && area.mediaKitUrl && (
                <a className="pill" href={area.mediaKitUrl} target="_blank" rel="noreferrer">
                  {t.home.mediaKit}
                  <ArrowIcon />
                </a>
              )}
            </div>
          </div>

            {area.image ? (
              <figure className="ar-foto">
                <div className="ar-foto-marco">
                  <SanityImg image={area.image} alt={tr(area.imageAlt, lang)} sizes="(max-width: 900px) 92vw, 40vw" fill preload />
                </div>
                {tr(area.imageCaption, lang) && <figcaption>{tr(area.imageCaption, lang)}</figcaption>}
              </figure>
            ) : (
              byCategory.length > 0 && (
                <div className="ar-consola voz-consola estudio" id="demos" data-area={key}>
                  <div className="voz-consola-top">
                    <h2 className="voz-consola-titulo">{t.area.demosTitle}</h2>
                    <span className="ar-consola-play" aria-hidden="true">
                      <PlayIcon />
                    </span>
                  </div>
                  {byCategory.map((g) => (
                    <div key={g.c} className="ar-consola-grupo">
                      {byCategory.length > 1 && (
                        <h3 className="ar-consola-cat">{g.c === "sin" ? t.voiceCategories.otros : t.voiceCategories[g.c]}</h3>
                      )}
                      <DemoList demos={g.demos} labels={player} />
                    </div>
                  ))}
                  <p className="voz-consola-pie">{t.area.demosLede}</p>
                </div>
              )
            )}
        </div>
      </header>

      {/* Who she worked with: one loud line under the cover. */}
      {con.length > 0 && (
        <section className="ar-con" aria-labelledby="ar-con-title">
          <div className="ar-con-in">
            <h2 id="ar-con-title">{conTitle}</h2>
            <ul>
              {con.map((o) => (
                <li key={o._id}>{o.name}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="ar-hago" aria-labelledby="ar-hago-title">
          <h2 id="ar-hago-title" className="titulo">
            <Titulo text={t.area.services} />
          </h2>
          <div className="ar-hago-cuerpo">
            <ul className="ar-oficios">
              {services.map((s) => (
                <li key={s}>
                  <span className="voz-oficio-icono">
                    <Picto name={iconoDe(s)} />
                  </span>
                  {s}
                </li>
              ))}
            </ul>

            <aside className="ar-ficha" aria-label={t.area.sheet}>
              <ul className="ar-ficha-lista">
                {audience && (
                  <li>
                    <span className="voz-oficio-icono">
                      <Picto name="persona" />
                    </span>
                    <span>
                      <strong>{t.area.audience}</strong>
                      {audience}
                    </span>
                  </li>
                )}
                {languages && (
                  <li>
                    <span className="voz-oficio-icono">
                      <Picto name="mundo" />
                    </span>
                    <span>
                      <strong>{t.area.languages}</strong>
                      {languages}
                    </span>
                  </li>
                )}
                {equipment.length > 0 && (
                  <li>
                    <span className="voz-oficio-icono">
                      <Picto name="mic" />
                    </span>
                    <span>
                      <strong>{t.area.equipment}</strong>
                      {equipment.join(" ")}
                    </span>
                  </li>
                )}
              </ul>
              <Link className="pill pill--primary" href={hireHref}>
                {t.area.hire}
                <ArrowRightIcon />
              </Link>
            </aside>
          </div>
        </section>
      )}

      {highlight && (
        <section className="ar-destacado" aria-labelledby="highlight-title" data-forma={featured && featured.ratio < 1 ? "alto" : "ancho"}>
          <div className="ar-destacado-in">
            <div className="ar-destacado-pieza">
              {featured ? (
                <WorkTile item={featured} labels={t.player} sizes="(max-width: 900px) 92vw, 56vw" autoplay />
              ) : soloId && highlight.image ? (
                <div className="tile">
                  <YoutubeSolo
                    id={soloId}
                    title={tr(highlight.title, lang)}
                    labels={t.player}
                    cover={
                      <SanityImg image={highlight.image} alt={tr(highlight.imageAlt, lang)} sizes="(max-width: 900px) 92vw, 56vw" fill />
                    }
                  />
                </div>
              ) : (
                highlight.image && (
                  <div className="tile">
                    <div className="tile-media">
                      <SanityImg image={highlight.image} alt={tr(highlight.imageAlt, lang)} sizes="(max-width: 900px) 92vw, 56vw" fill />
                    </div>
                  </div>
                )
              )}
            </div>
            <div className="ar-destacado-texto">
              <h2 id="highlight-title" className="titulo">
                <Titulo text={tr(highlight.title, lang)} />
              </h2>
              {paragraphs(highlight.body, lang).map((p) => (
                <p key={p}>{p}</p>
              ))}
              {highlight.url && (
                <a className="pill" href={highlight.url} target="_blank" rel="noreferrer">
                  {tr(highlight.linkLabel, lang) || t.player.watch}
                  <ArrowIcon />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {key === "marcas" && (
        <section className="ar-redes" aria-labelledby="networks-title">
          <div className="ar-redes-in">
            <div className="ar-redes-cabeza">
              <h2 id="networks-title" className="titulo">
                <Titulo text={t.brands.networks} />
              </h2>
              {!ig && !(area.metrics ?? []).length && <p>{t.brands.metricsEmpty}</p>}
            </div>
            {ig && <InstagramPanel stats={ig} lang={lang} />}
            {!ig && (area.metrics ?? []).length > 0 && (
              <ul className="metrics">
                {area.metrics!.map((m, i) => (
                  <li key={i}>
                    <strong className="tnum">{m.value}</strong>
                    <span>{[tr(m.label, lang), tr(m.period, lang)].filter(Boolean).join(" · ")}</span>
                  </li>
                ))}
              </ul>
            )}
            <SocialList
              className="ar-redes-lista"
              socials={(settings?.socials ?? []).filter((s) =>
                ["instagram", "facebook", "youtube", "tiktok", "mediakit"].includes(s.platform),
              )}
            />
          </div>
        </section>
      )}

      {items.length > 0 && (
        <section className="ar-trabajos" id="trabajos" aria-labelledby="work-title">
          <div className="ar-trabajos-cabeza">
            <h2 id="work-title" className="titulo">
              <Titulo text={t.home.reelTitle} />
            </h2>
            <Link className="pill" href={href(lang, "portfolio")}>
              {t.home.reelAll}
              <ArrowIcon />
            </Link>
          </div>
          <ul className="mosaico" data-n={Math.min(items.length, 3)}>
            {items.map((item) => (
              <li key={item.id}>
                <WorkTile item={item} labels={t.player} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {others.length > 0 && (
        <nav className="ar-otras" aria-labelledby="others-title">
          <h2 id="others-title" className="titulo">
            <Titulo text={t.area.otherAreas} />
          </h2>
          <ul>
            {others.map((a) => (
              <li key={a.key}>
                <Link className="ar-otra" data-area={a.key} href={href(lang, a.key as RouteKey)}>
                  <span className="ar-otra-nombre">{tr(a.concept, lang)}</span>
                  <span className="ar-otra-resumen">{tr(a.summary, lang)}</span>
                  <span className="ar-otra-ir" aria-hidden="true">
                    <ArrowRightIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <ContactBand lang={lang} settings={settings} tipo={key} title={t.area.closeTitle} lede={t.area.closeLede} />
      <EnEscena selector=".ar-con-in, .ar-hago > .titulo, .ar-oficios, .ar-ficha, .ar-destacado-pieza, .ar-destacado-texto, .ar-redes-in, .ar-trabajos-cabeza, .mosaico > li, .ar-otras > .titulo, .ar-otras li" />
    </div>
  );
}
