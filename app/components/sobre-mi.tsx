import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { About, Settings } from "@/sanity/lib/types";
import { paragraphs, tr } from "../content/text";
import { ui } from "../content/ui";
import { anchorId, href, type Lang } from "../i18n";
import { ArrowRightIcon } from "./icons";
import { SanityImg } from "./sanity-image";
import { Titulo } from "./titulo";

/** Two photos of her at work on an event floor, shown as a pair beside her own line. */
const FOTOS = ["/media/rocio-evento-credencial-1.webp", "/media/rocio-evento-credencial-2.webp"] as const;

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Sobre mí, as three short parts that hand over to one another instead of one long column:
 * who she is (portrait, one statement, four facts), how she sees her work (her own line, two
 * photos, each idea in its own column) and her journey (a line of dated stops on the night field).
 * An index at the top jumps to each part and each part ends by naming the next.
 */
export function SobreMi({ lang, about, settings }: { lang: Lang; about: About | null; settings: Settings | null }) {
  const t = ui[lang];
  const [first, ...rest] = paragraphs(about?.body, lang);
  const quote = tr(about?.quote, lang);
  const milestones = about?.milestones ?? [];
  const dated = milestones.filter((m) => m.year?.trim() || m.ongoing);
  const undated = milestones.filter((m) => !(m.year?.trim() || m.ongoing));
  const formation = dated.length === 0 ? (about?.formation ?? []) : [];
  const instagram = settings?.socials?.find((s) => s.platform === "instagram");
  const id = anchorId(lang, "sobreMi");
  const hasView = Boolean(quote) || rest.length > 0;
  const hasPath = dated.length > 0 || formation.length > 0;
  const parts = [
    { key: "quien", label: t.about.parts.who, show: true },
    { key: "mirada", label: t.about.parts.view, show: hasView },
    { key: "recorrido", label: t.about.parts.path, show: hasPath },
  ].filter((p) => p.show);
  const order = (key: string) => num(parts.findIndex((p) => p.key === key));
  const after = (key: string) => parts[parts.findIndex((p) => p.key === key) + 1];

  /** The hand-over at the foot of a part: the name of the next one, as a jump to it. */
  const sigue = (from: string) => {
    const next = after(from);
    return next ? (
      <a className="sm-sigue" href={`#${id}-${next.key}`}>
        <span>{t.about.next}</span>
        {next.label}
        <ArrowRightIcon />
      </a>
    ) : null;
  };

  return (
    <section id={id} className="sobre" aria-labelledby="sobre-title">
      {/* Who she is */}
      <div className="sm-campo sm-campo--celeste">
        <div className="sm-inner">
          <header className="sobre-cabeza">
            <h2 id="sobre-title" className="titulo sobre-title">
              <Titulo text={t.about.title} />
            </h2>
            <nav className="sm-indice" aria-label={t.about.title}>
              {parts.map((p, i) => (
                <a key={p.key} href={`#${id}-${p.key}`}>
                  <span className="tnum" aria-hidden="true">
                    {num(i)}
                  </span>
                  {p.label}
                </a>
              ))}
            </nav>
          </header>

          <div id={`${id}-quien`} className="sm-parte sm-quien">
            {about?.portrait && (
              <div className="sm-retrato">
                <SanityImg
                  image={about.portrait}
                  alt={tr(about.portraitAlt, lang)}
                  sizes="(max-width: 900px) 90vw, 36vw"
                  fill
                />
              </div>
            )}
            <div className="sm-quien-texto">
              <h3 className="sm-rotulo">
                <span className="tnum" aria-hidden="true">
                  {order("quien")}
                </span>
                {t.about.parts.who}
              </h3>
              {first && <p className="sm-statement">{first}</p>}
            </div>

            <dl className="sm-datos" aria-label={t.about.facts}>
              <div>
                <dt>{t.about.craft}</dt>
                <dd>{t.about.craftValue}</dd>
              </div>
              <div>
                <dt>{t.about.licence}</dt>
                <dd>{t.about.licenceValue}</dd>
              </div>
              <div>
                <dt>{t.about.languages}</dt>
                <dd>
                  {t.about.languagesValue}
                  <span className="sm-datos-nota">ES · EN</span>
                </dd>
              </div>
              {instagram?.url && (
                <div>
                  <dt>{t.about.social}</dt>
                  <dd>
                    <a href={instagram.url} target="_blank" rel="noopener noreferrer">
                      {instagram.handle ?? "@rociodevoces"}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {sigue("quien")}
          </div>
        </div>
      </div>

      {/* How she sees her work */}
      {hasView && (
        <div className="sm-campo sm-campo--papel">
          <div id={`${id}-mirada`} className="sm-inner sm-parte sm-mirada">
            <h3 className="sm-rotulo">
              <span className="tnum" aria-hidden="true">
                {order("mirada")}
              </span>
              {t.about.parts.view}
            </h3>
            <div className="sm-mirada-arriba">
              {quote && (
                <blockquote className="sm-cita">
                  <p>{quote}</p>
                </blockquote>
              )}
              <div className="sm-fotos">
                <figure>
                  <Image src={FOTOS[0]} alt={t.about.photoAlt1} sizes="(max-width: 900px) 45vw, 20vw" fill />
                </figure>
                <figure>
                  <Image src={FOTOS[1]} alt={t.about.photoAlt2} sizes="(max-width: 900px) 45vw, 20vw" fill />
                </figure>
              </div>
            </div>
            {rest.length > 0 && (
              <ol className="sm-ideas">
                {rest.map((p, i) => (
                  <li key={p}>
                    <span className="tnum" aria-hidden="true">
                      {num(i)}
                    </span>
                    <p>{p}</p>
                  </li>
                ))}
              </ol>
            )}
            {sigue("mirada")}
          </div>
        </div>
      )}

      {/* Her journey */}
      {hasPath && (
        <div className="sm-campo sm-campo--noche estudio">
          <div id={`${id}-recorrido`} className="sm-inner sm-parte sm-recorrido">
            <div className="sm-ruta-cabeza">
              <h3 className="sm-rotulo">
                <span className="tnum" aria-hidden="true">
                  {order("recorrido")}
                </span>
                {t.about.parts.path}
              </h3>
              {dated.length > 0 && <p>{t.about.journeyLede}</p>}
            </div>

            {dated.length > 0 && (
              <ol className="sm-ruta">
                {dated.map((m, i) => {
                  const detail = tr(m.detail, lang);
                  return (
                    <li
                      key={m._key}
                      className={m.ongoing ? "sm-parada is-ongoing" : "sm-parada"}
                      style={{ "--i": i } as CSSProperties}
                    >
                      <p className="sm-parada-year tnum">{m.year?.trim() || t.about.now}</p>
                      {m.kind && <p className="sm-parada-kind">{t.about.kinds[m.kind]}</p>}
                      <h4 className="sm-parada-title">{tr(m.title, lang)}</h4>
                      {detail && <p className="sm-parada-detail">{detail}</p>}
                    </li>
                  );
                })}
              </ol>
            )}

            {formation.length > 0 && (
              <ul className="sm-ruta">
                {formation.map((f, i) => (
                  <li key={tr(f.title, "es")} className="sm-parada" style={{ "--i": i } as CSSProperties}>
                    <p className="sm-parada-kind">{t.about.formation}</p>
                    <h4 className="sm-parada-title">{tr(f.title, lang)}</h4>
                    {tr(f.detail, lang) && <p className="sm-parada-detail">{tr(f.detail, lang)}</p>}
                  </li>
                ))}
              </ul>
            )}

            <div className="sm-tambien">
              {undated.length > 0 && (
                <p>
                  <span className="sm-tambien-head">{t.about.also}</span>
                  {undated.map((m) => (
                    <span key={m._key} className="sm-tambien-item">
                      <strong>{tr(m.title, lang)}</strong>
                      {tr(m.detail, lang) && <> · {tr(m.detail, lang)}</>}
                    </span>
                  ))}
                </p>
              )}
              <Link className="pill pill--primary" href={href(lang, "contacto")}>
                {t.nav.cta}
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
