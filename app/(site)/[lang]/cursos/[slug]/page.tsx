import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { imageUrl } from "@/sanity/lib/image";
import { ContactBand } from "../../../../components/blocks";
import { ArrowLeftIcon, ArrowRightIcon } from "../../../../components/icons";
import { OfferCta, offerFacts, offerHref } from "../../../../components/offers";
import { SanityImg } from "../../../../components/sanity-image";
import { ShareBar } from "../../../../components/share";
import { StoryBody } from "../../../../components/story-body";
import { Titulo } from "../../../../components/titulo";
import { Picto } from "../../../../components/voces-home";
import { getOffer, getOfferSlugs, getSettings } from "../../../../content/data";
import { absoluteUrl, pageMeta } from "../../../../content/meta";
import { paragraphs, tr } from "../../../../content/text";
import { BRAND, ui } from "../../../../content/ui";
import { href, isLang, LOCALES } from "../../../../i18n";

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

  const facts: { icon: Parameters<typeof Picto>[0]["name"]; label: string; value: string }[] = [
    { icon: offer.modality === "online" ? ("pantalla" as const) : ("lugar" as const), label: t.offers.facts.modality, value: offer.modality ? t.offers.modalities[offer.modality] : "" },
    { icon: "reloj" as const, label: t.offers.facts.duration, value: tr(offer.duration, lang) },
    { icon: "calendario" as const, label: t.offers.facts.schedule, value: tr(offer.schedule, lang) },
    { icon: "lugar" as const, label: t.offers.facts.place, value: tr(offer.place, lang) },
    { icon: "precio" as const, label: t.offers.facts.price, value: tr(offer.price, lang) },
  ].filter((f) => f.value);
  const hasMain = body.length > 0 || audience.length > 0 || outcomes.length > 0 || program.length > 0 || includes.length > 0;
  const askHref = `${href(lang, "contacto")}?tipo=otros&sobre=${encodeURIComponent(title)}`;

  return (
    <>
      <div className="sub">
        <article className="cur-pag">
          {/* The cover: the course named at poster size on the sun, its photo pasted beside it. */}
          <header className="cur-cab">
            <div className="cur-cab-in">
              <div className="cur-cab-texto">
                <Link className="cur-volver" href={href(lang, "cursos")}>
                  <ArrowLeftIcon />
                  {t.offers.back}
                </Link>
                <h1 className="titulo">
                  <Titulo text={title} />
                </h1>
                {paragraphs(offer.description, lang).map((p) => (
                  <p key={p} className="cur-bajada">
                    {p}
                  </p>
                ))}
                <div className="cur-acciones">
                  <OfferCta offer={offer} lang={lang} className="pill pill--primary" />
                  <Link className="pill" href={askHref}>
                    {t.offers.questions}
                  </Link>
                </div>
              </div>
              {offer.image && (
                <figure className="ar-foto cur-foto">
                  <div className="ar-foto-marco">
                    <SanityImg image={offer.image} alt={tr(offer.imageAlt, lang) || title} sizes="(max-width: 900px) 88vw, 36vw" fill preload contain />
                  </div>
                  <figcaption>{t.offers.kind[offer.kind]}</figcaption>
                </figure>
              )}
            </div>
          </header>

          {/* Its facts on one sheet that straddles the field and the page. */}
          {facts.length > 0 && (
            <dl className="cur-ficha" aria-label={t.offers.details}>
              {facts.map((f) => (
                <div key={f.label}>
                  <span className="voz-oficio-icono">
                    <Picto name={f.icon} />
                  </span>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {hasMain && (
            <div className="cur-main">
              {body.length > 0 && <StoryBody blocks={body} lang={lang} textLang={bodyLang} />}

              {audience.length > 0 && (
                <section className="cur-parte" aria-labelledby="course-audience">
                  <h2 id="course-audience">{t.offers.audience}</h2>
                  {audience.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              )}

              {outcomes.length > 0 && (
                <section className="cur-parte" aria-labelledby="course-outcomes">
                  <h2 id="course-outcomes">{t.offers.outcomes}</h2>
                  <ul className="cur-puntos">
                    {outcomes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </section>
              )}

              {program.length > 0 && (
                <section className="cur-parte" aria-labelledby="course-program">
                  <h2 id="course-program">{t.offers.program}</h2>
                  <ol className="cur-programa">
                    {program.map((p, i) => (
                      <li key={p._key}>
                        <span className="cur-programa-n tnum" aria-hidden>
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
                <section className="cur-parte" aria-labelledby="course-includes">
                  <h2 id="course-includes">{t.offers.includes}</h2>
                  <ul className="cur-puntos">
                    {includes.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          <footer className="cur-cierre">
            {/* With nothing between the cover and here, the cover already holds these actions. */}
            {hasMain && (
            <div className="cur-cierre-hoja">
              <p className="cur-cierre-titulo">{title}</p>
              {tr(offer.price, lang) && <p className="cur-precio tnum">{tr(offer.price, lang)}</p>}
              <div className="cur-acciones">
                <OfferCta offer={offer} lang={lang} className="pill pill--primary" />
                <Link className="pill" href={askHref}>
                  {t.offers.questions}
                </Link>
              </div>
            </div>
            )}
            <ShareBar url={url} title={title} labels={shareLabels} />
          </footer>

          {jsonLd && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
          )}
        </article>

        {offer.others.length > 0 && (
          <nav className="ar-otras cur-otros" aria-labelledby="course-others">
            <h2 id="course-others" className="titulo">
              <Titulo text={t.offers.others} />
            </h2>
            <ul>
              {offer.others.map((o, i) => (
                <li key={o._id}>
                  <Link className="ar-otra" data-n={i % 3} href={offerHref(lang, o)!}>
                    <span className="cur-otro-tipo">{t.offers.kind[o.kind]}</span>
                    <span className="cur-otro-nombre">{tr(o.title, lang)}</span>
                    {offerFacts(o, lang) && <span className="ar-otra-resumen">{offerFacts(o, lang)}</span>}
                    <span className="ar-otra-ir" aria-hidden="true">
                      <ArrowRightIcon />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <ContactBand lang={lang} settings={settings} tipo="otros" />
    </>
  );
}
