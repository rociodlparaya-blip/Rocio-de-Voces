import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { imageUrl } from "@/sanity/lib/image";
import type { OfferDetail } from "@/sanity/lib/types";
import { ContactBand } from "../../../../components/blocks";
import { ArrowLeftIcon, ArrowRightIcon } from "../../../../components/icons";
import { OfferCta, offerFacts, offerHref } from "../../../../components/offers";
import { SanityImg } from "../../../../components/sanity-image";
import { ShareBar } from "../../../../components/share";
import { StoryBody } from "../../../../components/story-body";
import { getOffer, getOfferSlugs, getSettings } from "../../../../content/data";
import { absoluteUrl, pageMeta } from "../../../../content/meta";
import { paragraphs, tr } from "../../../../content/text";
import { BRAND, ui } from "../../../../content/ui";
import { href, isLang, LOCALES, type Lang } from "../../../../i18n";

export async function generateStaticParams() {
  const slugs = await getOfferSlugs();
  // Cache Components needs at least one path to prerender; an unknown slug simply 404s.
  const list = slugs.length ? slugs.slice(0, 50) : [{ slug: "_" }];
  return LOCALES.flatMap((lang) => list.map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cursos/[slug]">) {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const [offer, settings] = await Promise.all([getOffer(slug), getSettings()]);
  if (!offer) return {};
  return pageMeta({
    lang,
    key: "cursos",
    rest: slug,
    title: tr(offer.title, lang),
    description: paragraphs(offer.description, lang)[0],
    settings,
    image: offer.image,
  });
}

// The course depends on the URL, so it streams in behind Suspense; the page around it is shared.
export default function Curso({ params }: PageProps<"/[lang]/cursos/[slug]">) {
  return (
    <Suspense fallback={<div className="news-wait" aria-busy="true" />}>
      <Course params={params} />
    </Suspense>
  );
}

const COURSE_KINDS = new Set(["curso", "hotmart", "ingles"]);

async function Course({ params }: Pick<PageProps<"/[lang]/cursos/[slug]">, "params">) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [offer, settings] = await Promise.all([getOffer(slug), getSettings()]);
  if (!offer) notFound();

  const title = tr(offer.title, lang);
  const url = absoluteUrl(href(lang, "cursos", slug));
  // English falls back to Spanish block by block; mark it so screen readers switch voice.
  const ownBody = offer.body?.[lang]?.length ? offer.body[lang] : null;
  const body = ownBody ?? offer.body?.es ?? [];
  const bodyLang = !ownBody && lang !== "es" ? "es" : undefined;
  const outcomes = (offer.outcomes ?? []).map((o) => tr(o, lang)).filter(Boolean);
  const includes = (offer.includes ?? []).map((o) => tr(o, lang)).filter(Boolean);
  const program = (offer.program ?? []).filter((p) => tr(p.title, lang));
  const audience = paragraphs(offer.audience, lang);
  const shareLabels = { share: t.news.share, copyLink: t.news.copyLink, copied: t.news.copied };

  const jsonLd = COURSE_KINDS.has(offer.kind)
    ? {
        "@context": "https://schema.org",
        "@type": "Course",
        name: title,
        description: tr(offer.description, lang),
        url,
        inLanguage: lang === "es" ? "es-AR" : "en",
        image: offer.image ? [imageUrl(offer.image).width(1600).url()] : undefined,
        provider: { "@type": "Person", name: "Rocío Araya", url: absoluteUrl(href(lang, "home")) },
        publisher: { "@type": "Organization", name: BRAND, url: absoluteUrl(href(lang, "home")) },
      }
    : null;

  return (
    <>
      <article className="course">
        <header className="course-head">
          <p className="course-kind">{t.offers.kind[offer.kind]}</p>
          <h1>{title}</h1>
          {paragraphs(offer.description, lang).map((p) => (
            <p key={p} className="course-dek">
              {p}
            </p>
          ))}
        </header>

        {offer.image && (
          <figure className="course-cover">
            <SanityImg image={offer.image} alt={tr(offer.imageAlt, lang)} sizes="(max-width: 1180px) 100vw, 1180px" preload />
          </figure>
        )}

        <div className="course-grid">
          <aside className="course-card" aria-label={t.offers.details}>
            <Facts offer={offer} lang={lang} />
            <OfferCta offer={offer} lang={lang} className="btn btn--primary course-cta" />
            <Link className="link-arrow" href={`${href(lang, "contacto")}?tipo=otros&sobre=${encodeURIComponent(title)}`}>
              {t.offers.questions}
              <ArrowRightIcon />
            </Link>
          </aside>

          <div className="course-main">
            {body.length > 0 && <StoryBody blocks={body} lang={lang} textLang={bodyLang} />}

            {audience.length > 0 && (
              <section className="course-part" aria-labelledby="course-audience">
                <h2 id="course-audience">{t.offers.audience}</h2>
                {audience.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            )}

            {outcomes.length > 0 && (
              <section className="course-part" aria-labelledby="course-outcomes">
                <h2 id="course-outcomes">{t.offers.outcomes}</h2>
                <ul className="course-list">
                  {outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
            )}

            {program.length > 0 && (
              <section className="course-part" aria-labelledby="course-program">
                <h2 id="course-program">{t.offers.program}</h2>
                <ol className="course-program">
                  {program.map((p, i) => (
                    <li key={p._key}>
                      <span className="course-program-n tnum" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3>{tr(p.title, lang)}</h3>
                        {paragraphs(p.detail, lang).map((d) => (
                          <p key={d}>{d}</p>
                        ))}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {includes.length > 0 && (
              <section className="course-part" aria-labelledby="course-includes">
                <h2 id="course-includes">{t.offers.includes}</h2>
                <ul className="course-list">
                  {includes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </section>
            )}

            <div className="course-close">
              <p>{title}</p>
              {tr(offer.price, lang) && <p className="price tnum">{tr(offer.price, lang)}</p>}
              <OfferCta offer={offer} lang={lang} />
            </div>

            <footer className="story-foot course-foot">
              <ShareBar url={url} title={title} labels={shareLabels} />
              <Link className="link-arrow link-arrow--back" href={href(lang, "cursos")}>
                <ArrowLeftIcon />
                {t.offers.back}
              </Link>
            </footer>
          </div>
        </div>

        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        )}
      </article>

      {offer.others.length > 0 && (
        <section className="block" aria-labelledby="course-others">
          <h2 id="course-others" className="list-head">
            {t.offers.others}
          </h2>
          <ul className="course-others">
            {offer.others.map((o) => (
              <li key={o._id}>
                <Link href={offerHref(lang, o)!}>
                  <span className="course-kind">{t.offers.kind[o.kind]}</span>
                  <span className="course-others-title">{tr(o.title, lang)}</span>
                  {offerFacts(o, lang) && <span className="course-others-facts">{offerFacts(o, lang)}</span>}
                  <ArrowRightIcon />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ContactBand lang={lang} settings={settings} tipo="otros" />
    </>
  );
}

/** Modality, length, dates, place and price: only the ones she filled in. */
function Facts({ offer, lang }: { offer: OfferDetail; lang: Lang }) {
  const t = ui[lang].offers;
  const rows = [
    [t.facts.modality, offer.modality ? t.modalities[offer.modality] : ""],
    [t.facts.duration, tr(offer.duration, lang)],
    [t.facts.schedule, tr(offer.schedule, lang)],
    [t.facts.place, tr(offer.place, lang)],
    [t.facts.price, tr(offer.price, lang)],
  ].filter(([, v]) => v);
  if (!rows.length) return null;
  return (
    <dl className="course-facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
