import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { imageUrl } from "@/sanity/lib/image";
import { ContactBand } from "../../../../components/blocks";
import { Newsletter } from "../../../../components/newsletter";
import { ArrowLeftIcon } from "../../../../components/icons";
import { StoryCard, storyLang } from "../../../../components/news";
import { SanityImg } from "../../../../components/sanity-image";
import { ShareBar } from "../../../../components/share";
import { StoryBody } from "../../../../components/story-body";
import { getPost, getPostSlugs, getSettings } from "../../../../content/data";
import { absoluteUrl, pageMeta } from "../../../../content/meta";
import { formatNewsDate, formatNewsDateTime, readingMinutes, tr } from "../../../../content/text";
import { BRAND, ui } from "../../../../content/ui";
import { href, isLang, LOCALES, sectionHref } from "../../../../i18n";

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  // Cache Components needs at least one path to prerender; an unknown slug simply 404s.
  const list = slugs.length ? slugs.slice(0, 50) : [{ slug: "_" }];
  return LOCALES.flatMap((lang) => list.map(({ slug }) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/noticias/[slug]">) {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const [post, settings] = await Promise.all([getPost(slug), getSettings()]);
  if (!post) return {};
  return pageMeta({
    lang,
    key: "noticias",
    rest: slug,
    title: tr(post.title, lang),
    description: tr(post.excerpt, lang),
    settings,
    image: post.cover,
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      section: post.section ? tr(post.section.title, lang) : undefined,
    },
  });
}

// The story depends on the URL, so it streams in behind Suspense; the page around it is shared.
export default function Noticia({ params }: PageProps<"/[lang]/noticias/[slug]">) {
  return (
    <Suspense fallback={<div className="news-wait" aria-busy="true" />}>
      <Story params={params} />
    </Suspense>
  );
}

async function Story({ params }: Pick<PageProps<"/[lang]/noticias/[slug]">, "params">) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [post, settings] = await Promise.all([getPost(slug), getSettings()]);
  if (!post) notFound();

  const inSpanish = storyLang(post, lang);
  const body = (inSpanish ? post.body?.es : post.body?.[lang]?.length ? post.body[lang] : post.body?.es) ?? [];
  const title = tr(post.title, lang);
  const url = absoluteUrl(href(lang, "noticias", slug));
  const minutes = readingMinutes(body as { _type: string; children?: { text?: string }[] }[]);
  // Shown when she edited the story a day or more after publishing it.
  const updated = Date.parse(post._updatedAt) - Date.parse(post.publishedAt) > 864e5 ? post._updatedAt : null;
  const shareLabels = { share: t.news.share, copyLink: t.news.copyLink, copied: t.news.copied };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title,
    description: tr(post.excerpt, lang),
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    inLanguage: inSpanish ?? (lang === "es" ? "es-AR" : "en"),
    articleSection: post.section ? tr(post.section.title, lang) : undefined,
    image: post.cover ? [imageUrl(post.cover).width(1600).url()] : undefined,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: "Rocío Araya", url: absoluteUrl(href(lang, "home")) },
    publisher: { "@type": "Organization", name: BRAND, url: absoluteUrl(href(lang, "home")) },
  };

  return (
    <>
      <article className="story">
        <header className="story-head">
          <h1 lang={inSpanish}>{title}</h1>
          <p className="story-head-dek" lang={inSpanish}>{tr(post.excerpt, lang)}</p>
          <div className="byline">
            <p className="byline-who">
              {t.news.by} <strong>Rocío Araya</strong>
            </p>
            <p className="byline-when">
              {post.section && (
                <Link className="story-section" href={sectionHref(lang, post.section.slug)}>
                  {tr(post.section.title, lang)}
                </Link>
              )}
              <time className="tnum" dateTime={post.publishedAt}>
                {formatNewsDateTime(post.publishedAt, lang)}
              </time>
              <span>{t.news.readTime.replace("{n}", String(minutes))}</span>
              {updated && (
                <span>
                  {t.news.updated}{" "}
                  <time className="tnum" dateTime={updated}>
                    {formatNewsDate(updated, lang)}
                  </time>
                </span>
              )}
            </p>
          </div>
        </header>

        {post.cover && (
          <figure className="story-cover">
            <div className="story-cover-pic">
              <SanityImg image={post.cover} alt={tr(post.coverAlt, lang)} sizes="(max-width: 1180px) 100vw, 1180px" preload />
            </div>
            {(tr(post.coverCaption, lang) || post.coverCredit) && (
              <figcaption lang={inSpanish}>
                {tr(post.coverCaption, lang)}
                {post.coverCredit && (
                  <span className="story-credit">
                    {t.news.photo}: {post.coverCredit}
                  </span>
                )}
              </figcaption>
            )}
          </figure>
        )}

        {inSpanish && t.news.onlySpanish && (
          <p className="story-notice">
            {t.news.onlySpanish}
          </p>
        )}

        {body.length > 0 && <StoryBody blocks={body} lang={lang} textLang={inSpanish} />}

        <footer className="story-foot">
          <ShareBar url={url} title={title} labels={shareLabels} />
          <Link className="link-arrow link-arrow--back" href={href(lang, "noticias")}>
            <ArrowLeftIcon />
            {t.news.back}
          </Link>
        </footer>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </article>

      {post.related.length > 0 && (
        <section className="block story-related" aria-labelledby="related-title">
          <h2 id="related-title" className="list-head">
            {t.news.related}
          </h2>
          <div className="story-second" data-count={post.related.length}>
            {post.related.map((p) => (
              <StoryCard key={p._id} post={p} lang={lang} />
            ))}
          </div>
        </section>
      )}

      <div className="block block--tight story-newsletter">
        <Newsletter lang={lang} source="nota" />
      </div>

      <ContactBand lang={lang} settings={settings} />
    </>
  );
}
