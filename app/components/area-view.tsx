import Link from "next/link";
import type { Area, AreaKey, InstagramStats, Settings, VoiceCategory, Work } from "@/sanity/lib/types";
import { toDemos } from "../content/data";
import { paragraphs, splitTitle, tr } from "../content/text";
import { ui } from "../content/ui";
import { isVisual, toItem } from "../content/work";
import { href, type Lang } from "../i18n";
import { AreaIndex, ContactBand, SectionHead, SocialList } from "./blocks";
import { DemoList } from "./demos";
import { InstagramPanel } from "./instagram-stats";
import { ArrowIcon, ArrowRightIcon, PlayIcon } from "./icons";
import { TileGrid, WorkTile } from "./media";
import { SanityImg } from "./sanity-image";

const CATEGORY_ORDER: (VoiceCategory | "sin")[] = ["comercial", "institucional", "narracion", "otros", "sin"];

/** The page of one area: who it is for, what she does, real work, and a way to hire her for exactly this. */
export function AreaView({
  lang,
  area,
  works,
  areas,
  settings,
  instagram: ig = null,
}: {
  lang: Lang;
  area: Area;
  works: Work[];
  areas: Area[];
  settings: Settings | null;
  /** Marcas: her Instagram numbers, when synced and switched on. */
  instagram?: InstagramStats | null;
}) {
  const t = ui[lang];
  const key: AreaKey = area.key;
  const services = (area.services ?? []).map((s) => tr(s, lang)).filter(Boolean);
  const demoWorks = works.filter((w) => w.format === "audio" && w.audioUrl);
  const hireHref = `${href(lang, "contacto")}?tipo=${key}`;
  const highlight = area.highlight?.title?.es ? area.highlight : null;
  // A piece already shown in the header photo or the highlight is not listed again below.
  const featured = highlight?.work ? toItem(highlight.work, lang) : null;
  const shown = new Set([area.image?.asset?._ref, highlight?.image?.asset?._ref].filter(Boolean));
  const items = works
    .filter(
      (w) =>
        w._id !== highlight?.work?._id &&
        !(w.image?.asset?._ref && shown.has(w.image.asset._ref)) &&
        !(highlight?.url && w.url === highlight.url),
    )
    .map((w) => toItem(w, lang))
    .filter(isVisual);
  const player = {
    play: t.player.play,
    pause: t.player.pause,
    seek: t.player.seek,
  };
  const intro = paragraphs(area.intro, lang);
  const [lead, rest] = splitTitle(tr(area.title, lang), tr(area.concept, lang));

  const byCategory = CATEGORY_ORDER.map((c) => ({
    c,
    demos: toDemos(
      demoWorks.filter((w) => (c === "sin" ? !w.voiceCategory : w.voiceCategory === c)),
      lang,
    ),
  })).filter((g) => g.demos.length > 0);

  return (
    <>
      {/* The area opens in the night studio, lit in its own colour, and comes into focus on arrival. */}
      <div className="estudio estudio--area" data-area={key}>
      <header className="area-head" data-has-image={!!area.image}>
        <div className="area-copy">
          <h1>
            {lead}
            {rest && (
              <>
                {" "}
                <em>{rest}</em>
              </>
            )}
          </h1>
          {intro.map((p) => (
            <p key={p} className="lede">
              {p}
            </p>
          ))}
          {tr(area.audience, lang) && <p className="area-audience">{tr(area.audience, lang)}</p>}
          {tr(area.languages, lang) && (
            <p className="area-langs">
              <span className="langs-tag" aria-hidden="true">
                ES · EN
              </span>
              {tr(area.languages, lang)}
            </p>
          )}
          <div className="actions">
            <Link className="btn btn--primary" href={hireHref}>
              {t.area.hire}
              <ArrowRightIcon />
            </Link>
            {byCategory.length > 0 && (
              <a className="btn" href="#demos">
                <PlayIcon />
                {t.area.listenDemos}
              </a>
            )}
            {key === "marcas" && area.mediaKitUrl && (
              <a className="btn" href={area.mediaKitUrl} target="_blank" rel="noreferrer">
                {t.home.mediaKit}
                <ArrowIcon />
              </a>
            )}
          </div>
        </div>
        {area.image ? (
          <figure className="area-media">
            <div className="area-photo">
              <SanityImg image={area.image} alt={tr(area.imageAlt, lang)} sizes="(max-width: 900px) 92vw, 40vw" fill preload />
            </div>
            {tr(area.imageCaption, lang) && <figcaption>{tr(area.imageCaption, lang)}</figcaption>}
          </figure>
        ) : (
          services.length > 0 && (
            <section className="area-services area-services--side" aria-labelledby="services-title">
              <h2 id="services-title" className="list-head">
                {t.area.services}
              </h2>
              <ul className="serif-list">
                {services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
          )
        )}
      </header>
      </div>

      {area.image && services.length > 0 && (
        <section className="block area-services" aria-labelledby="services-title">
          <h2 id="services-title" className="list-head">
            {t.area.services}
          </h2>
          <ul className="serif-list serif-list--cols">
            {services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {highlight && (
        <section className="highlight" aria-labelledby="highlight-title">
          <div className="highlight-inner">
            {featured ? (
              <div className="highlight-media highlight-media--work">
                <WorkTile item={featured} labels={t.player} sizes="(max-width: 900px) 92vw, 52vw" />
              </div>
            ) : (
              highlight.image && (
                <figure className="highlight-media">
                  {highlight.url ? (
                    <a href={highlight.url} target="_blank" rel="noreferrer">
                      <SanityImg
                        image={highlight.image}
                        alt={tr(highlight.imageAlt, lang)}
                        sizes="(max-width: 900px) 92vw, 52vw"
                      />
                    </a>
                  ) : (
                    <SanityImg image={highlight.image} alt={tr(highlight.imageAlt, lang)} sizes="(max-width: 900px) 92vw, 52vw" />
                  )}
                </figure>
              )
            )}
            <div className="highlight-copy">
              <h2 id="highlight-title">{tr(highlight.title, lang)}</h2>
              {paragraphs(highlight.body, lang).map((p) => (
                <p key={p}>{p}</p>
              ))}
              {highlight.url && (
                <a className="btn" href={highlight.url} target="_blank" rel="noreferrer">
                  {tr(highlight.linkLabel, lang) || t.player.watch}
                  <ArrowIcon />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {byCategory.length > 0 && (
        <section className="block" id="demos" aria-labelledby="demos-title">
          <SectionHead id="demos-title" title={t.area.demosTitle} lede={t.area.demosLede} />
          {byCategory.map((g) => (
            <div key={g.c} className="demo-group">
              {byCategory.length > 1 && (
                <h3 className="list-head">{g.c === "sin" ? t.voiceCategories.otros : t.voiceCategories[g.c]}</h3>
              )}
              <DemoList demos={g.demos} labels={player} />
            </div>
          ))}
          {tr(area.equipment, lang) && (
            <div className="equipment">
              <h3 className="list-head">{t.area.equipment}</h3>
              {paragraphs(area.equipment, lang).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
        </section>
      )}

      {key === "marcas" && (
        <section className="block" aria-labelledby="networks-title">
          <SectionHead
            id="networks-title"
            title={t.brands.networks}
            lede={ig || (area.metrics ?? []).length ? undefined : t.brands.metricsEmpty}
          />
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
            socials={(settings?.socials ?? []).filter((s) =>
              ["instagram", "facebook", "youtube", "tiktok", "mediakit"].includes(s.platform),
            )}
          />
        </section>
      )}

      {items.length > 0 && (
        // A single piece sits beside its heading instead of leaving an empty track.
        <section className={`block area-work${items.length === 1 ? " area-work--single" : ""}`} aria-labelledby="work-title">
          <div className="area-work-head">
            <h2 id="work-title" className="list-head">
              {t.area.work}
            </h2>
            {items.length === 1 && (
              <Link className="link-arrow" href={href(lang, "portfolio")}>
                {t.home.reelAll}
                <ArrowIcon />
              </Link>
            )}
          </div>
          <TileGrid items={items} labels={t.player} />
        </section>
      )}

      <nav className="block" aria-labelledby="others-title">
        <h2 id="others-title" className="list-head">
          {t.area.otherAreas}
        </h2>
        <AreaIndex lang={lang} areas={areas} exclude={key} />
      </nav>

      <ContactBand lang={lang} settings={settings} tipo={key} title={t.area.closeTitle} lede={t.area.closeLede} />
    </>
  );
}
