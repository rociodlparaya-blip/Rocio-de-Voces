import Link from "next/link";
import type { Area, Work } from "@/sanity/lib/types";
import { toDemos } from "../content/data";
import { paragraphs, splitTitle, tr, youtubeId } from "../content/text";
import { ui } from "../content/ui";
import { isVisual, toItem } from "../content/work";
import { href, type Lang, type RouteKey } from "../i18n";
import { DemoList } from "./demos";
import { Deslizador } from "./deslizador";
import { EnEscena } from "./en-escena";
import { ArrowIcon, ArrowRightIcon } from "./icons";
import { WorkTile, YoutubeSolo } from "./media";
import { SanityImg } from "./sanity-image";
import { Titulo } from "./titulo";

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
      "Estudio profesional propio con microfonía de condensador y entrega en 3 días hábiles",
    ],
    en: [
      "Commercial voice-over for television, radio, and digital advertising",
      "Corporate voice-over for brand films, manifestos, and industrial videos",
      "Narration for audiobooks, documentaries, and high-impact podcasts",
      "Dubbing and voiceover in Neutral Latin American Spanish, Argentine, and English",
      "Dedicated home studio with condenser microphone and mastered delivery in 3 business days",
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

/** What stands behind each voice, said in one line beside its number. */
export const SELLOS: Record<string, { es: string; en: string }> = {
  periodismo: { es: "Mundial 2026 USA · En vivo", en: "World Cup 2026 USA · Live" },
  locucion: { es: "Matrícula ISER 13916", en: "ISER licence 13916" },
  conduccion: { es: "Host bilingüe · Escenario", en: "Bilingual host · Stage" },
  marcas: { es: "Redes · Campañas · A cámara", en: "Social · Campaigns · On camera" },
};

/** Line pictograms for what she does, in the stroke of her five trades. */
const ICONOS = {
  mic: ["M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z", "M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"],
  camara: ["M3 7h12v10H3z", "M15 10.5l6-3v9l-6-3"],
  charla: ["M4 5h16v11H9l-5 4z"],
  nota: ["M6 3h12v18H6z", "M9 8h6M9 12h6M9 16h3"],
  mundo: ["M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z", "M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"],
  spot: ["M4 10v4h3l8 4V6l-8 4z", "M18 9.5a3.5 3.5 0 0 1 0 5"],
  institucion: ["M5 21V5l7-2v18M12 9h7v12M3 21h18", "M8 8h1M8 12h1M8 16h1M15 13h1M15 17h1"],
  libro: ["M4 5c3-1 6-1 8 1c2-2 5-2 8-1v14c-3-1-6-1-8 1c-2-2-5-2-8-1z", "M12 6v14"],
  marca: ["M12 3l2.6 5.6l6.1.7l-4.5 4.2l1.2 6l-5.4-3l-5.4 3l1.2-6l-4.5-4.2l6.1-.7z"],
  escenario: ["M8 4h8l1 6H7z", "M5 10h14M9 10v10M15 10v10M7 20h10"],
  panel: [
    "M5.5 8.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1-5 0z",
    "M13.5 8.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1-5 0z",
    "M3 19c0-3 2-5 5-5s5 2 5 5M14 14.3c3-.9 7 .4 7 4.7",
  ],
  vivo: ["M11 12a1 1 0 1 1 2 0a1 1 0 1 1-2 0z", "M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.7 6a9 9 0 0 0 0 12M18.3 6a9 9 0 0 1 0 12"],
  persona: ["M8.5 7.5a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1-7 0z", "M5 20c0-4 3-6 7-6s7 2 7 6"],
  redes: ["M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z", "M10.5 6h3M11 18h2"],
  chispa: ["M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11"],
  reloj: ["M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z", "M12 7.5V12l3.2 2"],
  calendario: ["M4 6h16v14H4z", "M4 10.5h16M8 3.5V8M16 3.5V8"],
  lugar: ["M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z", "M9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0z"],
  precio: ["M3 12.5V4h8.5l9.5 9.5l-8 8z", "M7.4 8.4h.2"],
  pantalla: ["M3 5h18v12H3z", "M9 21h6M12 17v4"],
} as const;

type Icono = keyof typeof ICONOS;

/** The pictogram of a service, read from its own words (she writes them in the panel). */
const REGLAS: [RegExp, Icono][] = [
  [/moder|panel|charla|debate|roundtable/, "panel"],
  [/cámara|camera/, "camara"],
  [/cotiza|quote|presupuesto/, "nota"],
  [/entrevist|interview/, "charla"],
  [/nota|guion|script|storytelling|article/, "nota"],
  [/conduc|host|evento|event|ceremon|emcee/, "escenario"],
  [/vivo|live|stream|móvil/, "vivo"],
  [/cobertura|coverage|report/, "camara"],
  [/corresponsal|internacional|bilingüe|inglés|english|correspondent|international/, "mundo"],
  [/spot|comercial|commercial|publicit|advert/, "spot"],
  [/institucional|corporat/, "institucion"],
  [/narra|audiolib|document|podcast/, "libro"],
  [/marca|brand/, "marca"],
  [/reel|posteo|redes|social|post/, "redes"],
  [/graba|equipo|estudio|studio|record|voz|voice|dubbing|doblaje/, "mic"],
];

export const iconoDe = (texto: string): Icono => REGLAS.find(([re]) => re.test(texto.toLowerCase()))?.[1] ?? "chispa";

export function Picto({ name }: { name: Icono }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {ICONOS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/**
 * "Mis voces" as three chapters, each on its own wash of colour and with no cards: a poster
 * numeral, the voice named at poster size with the rest of its title in her serif, what it is and
 * who it is for, its services as a numbered list, and one proof in place (a piece to watch, or her
 * demos on a dark console for the voice). The proof changes side from one chapter to the next.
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
  const Head = level === 1 ? "h1" : "h2";
  const Chapter = level === 1 ? "h2" : "h3";
  const Sub = level === 1 ? "h3" : "h4";
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section
      className={level === 1 ? "voces voces--pagina" : "voces"}
      aria-labelledby="voces-title"
    >
      <div className="voces-inner">
        <header className="voces-head">
          <Head id="voces-title" className="titulo">
            <Titulo text={level === 1 ? t.voces.title : t.home.vocesTitle} />
          </Head>
          <p className="voces-lede">{t.voces.lede}</p>
        </header>

        {/* The index: the three voices as one line, each a jump to its chapter. */}
        <nav className="voces-indice" aria-label={t.home.vocesTitle}>
          {areas.map((a, i) => (
            <a key={a.key} href={`#voz-${a.key}`} data-area={a.key}>
              <span className="tnum" aria-hidden="true">
                {num(i)}
              </span>
              {tr(a.concept, lang)}
            </a>
          ))}
        </nav>
      </div>

      {/* On phones the three voices slide sideways under their tabs (the landing only). */}
      {level === 2 && (
        <Deslizador
          carril="#voces-carril"
          variante="pestanas"
          label={t.home.vocesTitle}
          nombres={areas.map((a) => tr(a.concept, lang))}
          flechas={{ prev: t.home.prev, next: t.home.next }}
        />
      )}

      <div className="voces-carril" id="voces-carril">
      {areas.map((a, i) => {
        const key = a.key as RouteKey;
        const id = `voz-${a.key}`;
        const [intro] = paragraphs(a.intro, lang);

        // Services list from Sanity with curated fallback
        const sanityServices = (a.services ?? []).map((s) => tr(s, lang)).filter(Boolean);
        const services =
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
        const sello = SELLOS[a.key]?.[lang];
        const audience = tr(a.audience, lang);
        const equipment =
          a.key === "locucion"
            ? tr(a.equipment, lang) ||
              (lang === "es"
                ? "Home studio acústico propio · Entrega en 3 días hábiles"
                : "Own acoustic home studio · 3 business days turnaround")
            : "";

        return (
          <article
            key={a.key}
            id={id}
            className="voz"
            data-area={a.key}
            aria-labelledby={`${id}-title`}
          >
            <div className="voz-inner">
              <header className="voz-cabeza">
                <span className="voz-num tnum" aria-hidden="true">
                  {num(i)}
                </span>
                <Chapter id={`${id}-title`} className="voz-titulo">
                  <Link href={href(lang, key)}>
                    <span className="voz-marca">{lead}</span>
                    {rest && (
                      <>
                        {" "}
                        <em>{rest}</em>
                      </>
                    )}
                  </Link>
                </Chapter>
                <p className="voz-sello">
                  <span>ES · EN</span>
                  {sello && <span>{sello}</span>}
                </p>
              </header>

              <div className="voz-cuerpo">
                <div className="voz-texto">
                  {intro && <p className="voz-intro">{intro}</p>}

                  {services.length > 0 && (
                    <>
                      <Sub className="voz-etiqueta">{t.area.services}</Sub>
                      <ul className="voz-oficios">
                        {services.map((s, n) => (
                          <li key={n}>
                            <span className="voz-oficio-icono">
                              <Picto name={iconoDe(s)} />
                            </span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {/* The rest of the reading, folded: who it is for, languages, equipment. */}
                  {(audience || tr(a.languages, lang) || equipment) && (
                    <details className="voz-mas">
                      <summary>
                        <span className="voz-mas-signo" aria-hidden="true" />
                        {lang === "es" ? "Para quién es y cómo trabajo" : "Who it is for and how I work"}
                      </summary>
                      <ul className="voz-fichas">
                        {audience && (
                          <li>
                            <span className="voz-oficio-icono">
                              <Picto name="persona" />
                            </span>
                            <span>
                              <strong>{lang === "es" ? "Para quién es" : "Who it is for"}</strong>
                              {audience}
                            </span>
                          </li>
                        )}
                        {tr(a.languages, lang) && (
                          <li>
                            <span className="voz-oficio-icono">
                              <Picto name="mundo" />
                            </span>
                            <span>
                              <strong>{t.area.languages}</strong>
                              {tr(a.languages, lang)}
                            </span>
                          </li>
                        )}
                        {equipment && (
                          <li>
                            <span className="voz-oficio-icono">
                              <Picto name="mic" />
                            </span>
                            <span>
                              <strong>{t.area.equipment}</strong>
                              {equipment}
                            </span>
                          </li>
                        )}
                      </ul>
                    </details>
                  )}

                  <div className="voz-acciones">
                    <Link
                      className="pill pill--primary"
                      href={`${href(lang, "contacto")}?tipo=${a.key}`}
                    >
                      {t.area.hire}
                      <ArrowRightIcon />
                    </Link>
                    <Link className="pill" href={href(lang, key)}>
                      {t.area.see} {tr(a.concept, lang).toLowerCase()}
                    </Link>
                  </div>
                </div>

                {/* The proof, in place: her demos, a piece to watch, the featured story or a photo. */}
                <div className="voz-prueba">
                  {areaDemos.length > 0 ? (
                    <div className="voz-consola estudio" data-area={a.key}>
                      <div className="voz-consola-top">
                        <Sub className="voz-consola-titulo">{t.area.demosTitle}</Sub>
                        <Link className="link-arrow" href={`${href(lang, key)}#demos`}>
                          {t.home.listenAll}
                          <ArrowIcon />
                        </Link>
                      </div>
                      <DemoList demos={areaDemos} labels={player} />
                      <p className="voz-consola-pie">
                        {lang === "es"
                          ? "Audio grabado y masterizado en estudio propio."
                          : "Recorded and mastered in my own studio."}
                      </p>
                    </div>
                  ) : piece && isVisual(piece) ? (
                    <div className={piece.ratio < 1 ? "voz-pieza voz-pieza--alta" : "voz-pieza"}>
                      <WorkTile
                        item={piece}
                        labels={t.player}
                        sizes="(max-width: 900px) 92vw, 48vw"
                        autoplay
                      />
                      <p className="voz-epigrafe">{tr(highlight!.title, lang)}</p>
                    </div>
                  ) : highlight?.image ? (
                    <figure className="voz-pieza">
                      {youtubeId(highlight.video) ? (
                        <div className="tile voz-pieza-solo">
                          <YoutubeSolo
                            id={youtubeId(highlight.video)!}
                            title={tr(highlight.title, lang)}
                            labels={t.player}
                            cover={
                              <SanityImg
                                image={highlight.image}
                                alt={tr(highlight.imageAlt, lang)}
                                sizes="(max-width: 900px) 92vw, 48vw"
                                fill
                              />
                            }
                          />
                        </div>
                      ) : highlight.url ? (
                        <a
                          className="voz-pieza-link"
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
                      <figcaption className="voz-epigrafe">
                        <strong>{tr(highlight.title, lang)}</strong>
                        {highlight.body && <span>{paragraphs(highlight.body, lang)[0]}</span>}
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
                    </figure>
                  ) : a.image ? (
                    <figure className="voz-pieza voz-pieza--foto">
                      <SanityImg
                        image={a.image}
                        alt={tr(a.imageAlt, lang)}
                        sizes="(max-width: 900px) 92vw, 48vw"
                        fill
                      />
                    </figure>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        );
      })}
      </div>
      <EnEscena selector=".voces-head, .voces-indice, .voz-cabeza, .voz-texto, .voz-prueba" />
    </section>
  );
}
