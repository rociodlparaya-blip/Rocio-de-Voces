import Link from "next/link";
import type { Area, Work } from "@/sanity/lib/types";
import { toDemos } from "../content/data";
import { paragraphs, splitTitle, tr } from "../content/text";
import { ui } from "../content/ui";
import { isVisual, toItem } from "../content/work";
import { href, type Lang, type RouteKey } from "../i18n";
import { SectionHead } from "./blocks";
import { DemoList } from "./demos";
import { EnEscena } from "./en-escena";
import { ArrowIcon, ArrowRightIcon, CheckIcon } from "./icons";
import { WorkTile } from "./media";
import { SanityImg } from "./sanity-image";

/** Curated professional capabilities in case Sanity has empty lists */
const DEFAULT_SERVICES: Record<string, { es: string[]; en: string[] }> = {
  periodismo: {
    es: [
      "Móviles y coberturas periodísticas en vivo para TV, radio y plataformas digitales",
      "Conducción de programas informativos, noticieros y segmentos especiales",
      "Corresponsalías internacionales y coberturas especiales in situ (Mundial 2026 USA)",
      "Entrevistas en profundidad a referentes políticos, culturales y deportivos",
      "Producción periodística integral, guionado y storytelling documental",
    ],
    en: [
      "Live field reporting and breaking coverage for TV, radio, and streaming",
      "News anchoring, broadcast programs, and specialized report segments",
      "International correspondent coverage and on-site reporting (World Cup 2026 USA)",
      "In-depth interviews with political, cultural, and sports leaders",
      "Comprehensive journalism production, scriptwriting, and documentary storytelling",
    ],
  },
  locucion: {
    es: [
      "Spots comerciales y publicitarios para televisión, radio y medios digitales",
      "Locución institucional para videos corporativos, manifiestos y marcas",
      "Narración de audiolibros, documentales y podcasts de alta calidad",
      "Doblaje y voiceover en español neutro latinoamericano, rioplatense e inglés",
      "Estudio profesional propio con microfonía de condensador y entrega en 24h",
    ],
    en: [
      "Commercial voice-over for television, radio, and digital advertising",
      "Corporate voice-over for brand films, manifestos, and industrial videos",
      "Narration for audiobooks, documentaries, and high-impact podcasts",
      "Dubbing and voiceover in Neutral Latin American Spanish, Argentine, and English",
      "Dedicated home studio with condenser microphone and 24h mastered delivery",
    ],
  },
  conduccion: {
    es: [
      "Conducción presencial de eventos corporativos, congresos y galas de premiación",
      "Moderación de paneles de debate, mesas redondas y conferencias magistrales",
      "Host de transmisiones en streaming en vivo, alfombras rojas y festivales",
      "Conducción de ceremonias protocolares y actos institucionales",
      "Desempeño escénico bilingüe fluido (Español / Inglés en tiempo real)",
    ],
    en: [
      "Live on-stage hosting for corporate events, conventions, and galas",
      "Moderation of high-level discussion panels, roundtables, and keynotes",
      "Live stream hosting, red carpet interviews, and festival emcee",
      "Formal ceremonial hosting and protocol presentations",
      "Fluid bilingual stage presence (seamless Spanish / English live transitions)",
    ],
  },
};

/**
 * "Mis voces" redesign:
 * High-contrast, executive editorial dossier architecture.
 * Each area is presented with crystal-clear focus:
 * - Credentials & scope badge (e.g. ISER 13916, Mundial 2026, Bilingual Host)
 * - Authority headline in Newsreader serif
 * - Target audience ("Para quién es")
 * - Concrete deliverables checklist
 * - Live proof in place (interactive audio player console for Locución, broadcast video/work tile for Periodismo and Conducción)
 * - Direct, prominent actions to hire Rocío for exactly that area.
 */
export function VocesHome({
  lang,
  areas,
  demos,
  level = 2,
}: {
  lang: Lang;
  areas: Area[];
  demos: Work[];
  level?: 1 | 2;
}) {
  const t = ui[lang];
  const player = { play: t.player.play, pause: t.player.pause, seek: t.player.seek };
  const Chapter = level === 1 ? "h2" : "h3";
  const Sub = level === 1 ? "h3" : "h4";

  return (
    <section
      className={level === 1 ? "voces voces--pagina" : "voces"}
      aria-labelledby="voces-title"
    >
      <div className="voces-inner">
        {level === 1 ? (
          <header className="section-head">
            <h1 id="voces-title">{t.voces.title}</h1>
            <div className="section-head-side">
              <p>{t.voces.lede}</p>
            </div>
          </header>
        ) : (
          <SectionHead id="voces-title" title={t.home.vocesTitle} lede={t.voces.lede} />
        )}

        {/* Quick-Jump Navigation Tabs */}
        <nav className="voces-nav" aria-label={t.home.vocesTitle}>
          {areas.map((a, i) => (
            <a
              key={a.key}
              href={`#voz-${a.key}`}
              className="voces-nav-pill"
              data-area={a.key}
            >
              <span className="voces-nav-dot" aria-hidden="true" />
              <span className="voces-nav-num">0{i + 1}</span>
              <span className="voces-nav-label">{tr(a.concept, lang)}</span>
            </a>
          ))}
        </nav>

        {/* Dossier Cards List */}
        <div className="voces-list">
          {areas.map((a) => {
            const key = a.key as RouteKey;
            const id = `voz-${a.key}`;
            const [intro] = paragraphs(a.intro, lang);

            // Services list from Sanity with curated fallback
            const sanityServices = (a.services ?? []).map((s) => tr(s, lang)).filter(Boolean);
            const concreteServices =
              sanityServices.length >= 2
                ? sanityServices
                : DEFAULT_SERVICES[a.key]?.[lang] || sanityServices;

            const highlight = a.highlight?.title?.es ? a.highlight : null;
            const piece = highlight?.work ? toItem(highlight.work, lang) : null;
            const areaDemos =
              a.key === "locucion"
                ? toDemos(
                    demos.filter((w) => w.area === "locucion"),
                    lang,
                  )
                : [];

            const [lead, rest] = splitTitle(tr(a.title, lang), tr(a.concept, lang));

            return (
              <article
                key={a.key}
                id={id}
                className="voz-card"
                data-area={a.key}
                aria-labelledby={`${id}-title`}
              >
                {/* 1. Header of the Card: Clear Identity, Credentials & Scope */}
                <header className="voz-card-top">
                  <div className="voz-meta-tags">
                    <span className="voz-pill-concept">{tr(a.concept, lang)}</span>
                    <span className="voz-pill-lang">ES · EN</span>
                    {a.key === "periodismo" && (
                      <span className="voz-pill-highlight">
                        {lang === "es" ? "Mundial 2026 USA · En vivo" : "World Cup 2026 USA · Live"}
                      </span>
                    )}
                    {a.key === "locucion" && (
                      <span className="voz-pill-highlight">
                        {lang === "es" ? "Matrícula ISER 13916" : "ISER 13916 License"}
                      </span>
                    )}
                    {a.key === "conduccion" && (
                      <span className="voz-pill-highlight">
                        {lang === "es" ? "Host Bilingüe · Escenario" : "Bilingual Host · Stage"}
                      </span>
                    )}
                  </div>

                  <Chapter id={`${id}-title`} className="voz-card-title">
                    <Link href={href(lang, key)}>
                      {lead}
                      {rest && (
                        <>
                          {" "}
                          <em>{rest}</em>
                        </>
                      )}
                    </Link>
                  </Chapter>

                  {intro && <p className="voz-card-intro">{intro}</p>}
                </header>

                {/* 2. Main 2-Column Grid: Scope & Deliverables (Left) | Proof & Media (Right) */}
                <div className="voz-card-grid">
                  {/* Left Column: Target Audience, Capabilities, Guarantees, Actions */}
                  <div className="voz-scope-col">
                    {/* Target Audience */}
                    {tr(a.audience, lang) && (
                      <div className="voz-audience-card">
                        <span className="voz-label">
                          {lang === "es" ? "Para quién es" : "Ideal for"}
                        </span>
                        <p className="voz-audience-body">{tr(a.audience, lang)}</p>
                      </div>
                    )}

                    {/* Services Checklist */}
                    {concreteServices.length > 0 && (
                      <div className="voz-services-card">
                        <Sub className="voz-label">
                          {lang === "es" ? "Servicios y especialidades" : t.area.services}
                        </Sub>
                        <ul className="voz-services-checklist">
                          {concreteServices.map((s, idx) => (
                            <li key={idx} className="voz-service-item">
                              <span className="voz-check" aria-hidden="true">
                                <CheckIcon />
                              </span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Technical Specs / Guarantees */}
                    <div className="voz-specs-row">
                      {tr(a.languages, lang) && (
                        <div className="voz-spec">
                          <span className="voz-spec-k">{t.area.languages}</span>
                          <span className="voz-spec-v">{tr(a.languages, lang)}</span>
                        </div>
                      )}
                      {a.key === "locucion" && (
                        <div className="voz-spec">
                          <span className="voz-spec-k">{t.area.equipment}</span>
                          <span className="voz-spec-v">
                            {tr(a.equipment, lang) ||
                              (lang === "es"
                                ? "Home Studio acústico propio · Entrega 24h"
                                : "Dedicated acoustic home studio · 24h turnaround")}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action CTAs */}
                    <div className="voz-card-actions">
                      <Link
                        className="btn btn--primary"
                        href={`${href(lang, "contacto")}?tipo=${a.key}`}
                      >
                        {t.area.hire}
                        <ArrowRightIcon />
                      </Link>
                      <Link className="btn" href={href(lang, key)}>
                        {t.area.see} {tr(a.concept, lang).toLowerCase()}
                        <ArrowRightIcon />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: In-Place Proof / Audio Player / Media */}
                  <div className="voz-proof-col">
                    {areaDemos.length > 0 ? (
                      <div className="voz-audio-console">
                        <div className="voz-console-bar">
                          <div className="voz-console-title-group">
                            <span className="voz-console-badge">
                              <span className="voz-pulse-dot" aria-hidden="true" />
                              {lang === "es" ? "Demos al aire" : "On-air demos"}
                            </span>
                            <Sub className="voz-console-title">{t.area.demosTitle}</Sub>
                          </div>
                          <Link className="voz-console-link" href={`${href(lang, key)}#demos`}>
                            {t.home.listenAll}
                            <ArrowIcon />
                          </Link>
                        </div>
                        <p className="voz-console-hint">
                          {lang === "es"
                            ? "Audio masterizado en estudio propio. Tocá play para escuchar:"
                            : "Mastered audio from home studio. Tap play to listen:"}
                        </p>
                        <div className="voz-console-player-list">
                          <DemoList demos={areaDemos} labels={player} />
                        </div>
                        <div className="voz-console-footer">
                          <span className="voz-console-tech">
                            {lang === "es"
                              ? "Locutora Nacional matriculada (ISER 13916) · Neutro, Rioplatense e Inglés"
                              : "Certified National Voice Talent (ISER 13916) · Neutral, Argentine & English"}
                          </span>
                        </div>
                      </div>
                    ) : piece && isVisual(piece) ? (
                      <div className="voz-visual-proof">
                        <div className="voz-proof-bar">
                          <span className="voz-console-badge">
                            <span className="voz-pulse-dot" aria-hidden="true" />
                            {a.key === "periodismo"
                              ? lang === "es"
                                ? "Cobertura en pantalla"
                                : "On-screen reporting"
                              : lang === "es"
                                ? "En vivo en escenario"
                                : "Live on stage"}
                          </span>
                          <span className="voz-proof-title">{tr(highlight!.title, lang)}</span>
                        </div>
                        <div className="voz-visual-media">
                          <WorkTile
                            item={piece}
                            labels={t.player}
                            sizes="(max-width: 900px) 92vw, 48vw"
                          />
                        </div>
                      </div>
                    ) : highlight?.image ? (
                      <figure className="voz-visual-proof voz-feature-proof">
                        <div className="voz-proof-bar">
                          <span className="voz-console-badge">
                            <span className="voz-pulse-dot" aria-hidden="true" />
                            {lang === "es" ? "Destacado" : "Featured"}
                          </span>
                          <strong className="voz-proof-title">{tr(highlight.title, lang)}</strong>
                        </div>
                        <div className="voz-visual-media">
                          {highlight.url ? (
                            <a
                              className="voz-feature-link"
                              href={highlight.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <SanityImg
                                image={highlight.image}
                                alt={tr(highlight.imageAlt, lang)}
                                sizes="(max-width: 900px) 92vw, 48vw"
                              />
                            </a>
                          ) : (
                            <SanityImg
                              image={highlight.image}
                              alt={tr(highlight.imageAlt, lang)}
                              sizes="(max-width: 900px) 92vw, 48vw"
                            />
                          )}
                        </div>
                        {highlight.body && (
                          <figcaption className="voz-proof-caption">
                            <p>{paragraphs(highlight.body, lang)[0]}</p>
                            {highlight.url && (
                              <a
                                className="link-arrow"
                                href={highlight.url}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {tr(highlight.linkLabel, lang) || t.player.watch}
                                <ArrowIcon />
                              </a>
                            )}
                          </figcaption>
                        )}
                      </figure>
                    ) : a.image ? (
                      <figure className="voz-visual-proof voz-photo-proof">
                        <div className="voz-proof-bar">
                          <span className="voz-console-badge">
                            <span className="voz-pulse-dot" aria-hidden="true" />
                            {tr(a.concept, lang)}
                          </span>
                        </div>
                        <div className="voz-visual-media voz-photo-aspect">
                          <SanityImg
                            image={a.image}
                            alt={tr(a.imageAlt, lang)}
                            sizes="(max-width: 900px) 92vw, 48vw"
                            fill
                          />
                        </div>
                      </figure>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <EnEscena selector=".voces .section-head, .voces-nav, .voz-card" />
    </section>
  );
}
