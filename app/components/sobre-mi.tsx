import type { CSSProperties } from "react";
import type { About, Settings } from "@/sanity/lib/types";
import { paragraphs, tr } from "../content/text";
import { ui } from "../content/ui";
import { anchorId, type Lang } from "../i18n";
import { Figura } from "./figura";
import { SanityImg } from "./sanity-image";

/**
 * Sobre mí, as a chapter of the landing: her portrait and the short facts stay beside the reading
 * on wide screens; her bio, her own line, and her journey as a vertical timeline run beside them.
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

  return (
    <section id={anchorId(lang, "sobreMi")} className="sobre" aria-labelledby="sobre-title">
      <div className="sobre-side">
        {about?.portrait && (
          <div className="sobre-portrait">
            <Figura forma="sol" color="rosa" className="fig fig-sobre-sol" />
            <Figura forma="ondas" color="lima" className="fig fig-sobre-ondas" />
            <SanityImg image={about.portrait} alt={tr(about.portraitAlt, lang)} sizes="(max-width: 900px) 90vw, 32vw" fill />
          </div>
        )}
        <dl className="ficha" aria-label={t.about.facts}>
          <div>
            <dt>{t.about.craft}</dt>
            <dd>{t.footer.role}</dd>
          </div>
          <div>
            <dt>{t.about.licence}</dt>
            <dd>{t.about.licenceValue}</dd>
          </div>
          <div>
            <dt>{t.about.languages}</dt>
            <dd>
              <span className="langs-tag" aria-hidden="true">
                ES · EN
              </span>
              {t.about.languagesValue}
            </dd>
          </div>
          {instagram?.url && (
            <div>
              <dt>{t.about.social}</dt>
              <dd>
                <a className="ficha-link" href={instagram.url} target="_blank" rel="noopener noreferrer">
                  {instagram.handle ?? "@rociodevoces"}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="sobre-story">
        <h2 id="sobre-title" className="sobre-title">
          {t.about.title}
        </h2>
        <div className="sobre-texto">
          {first && <p className="statement">{first}</p>}
          {rest.map((p) => (
            <p key={p} className="sobre-body">
              {p}
            </p>
          ))}
          {quote && (
            <blockquote className="sobre-cita">
              <p>{quote}</p>
            </blockquote>
          )}
        </div>

        {dated.length > 0 && (
          <div className="recorrido">
            <div className="list-top">
              <h3 className="list-head">{t.about.journey}</h3>
              <p>{t.about.journeyLede}</p>
            </div>
            <ol className="linea">
              {dated.map((m, i) => {
                const detail = tr(m.detail, lang);
                return (
                  <li
                    key={m._key}
                    className={m.ongoing ? "hito is-ongoing" : "hito"}
                    style={{ "--i": i } as CSSProperties}
                  >
                    <p className="hito-year tnum">{m.year?.trim() || t.about.now}</p>
                    <span className="hito-mark" aria-hidden="true" />
                    <div className="hito-copy">
                      {m.kind && <p className="hito-kind">{t.about.kinds[m.kind]}</p>}
                      <h4 className="hito-title">{tr(m.title, lang)}</h4>
                      {detail && <p className="hito-detail">{detail}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
            {undated.length > 0 && (
              <div className="tambien">
                <h4 className="tambien-head">{t.about.also}</h4>
                <ul>
                  {undated.map((m) => (
                    <li key={m._key}>
                      <strong>{tr(m.title, lang)}</strong>
                      {tr(m.detail, lang) && <span>{tr(m.detail, lang)}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {formation.length > 0 && (
          <div className="recorrido">
            <h3 className="list-head">{t.about.formation}</h3>
            <ul className="creds">
              {formation.map((f) => (
                <li key={tr(f.title, "es")}>
                  <strong>{tr(f.title, lang)}</strong>
                  {tr(f.detail, lang) && <span>{tr(f.detail, lang)}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
