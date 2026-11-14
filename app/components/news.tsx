import Link from "next/link";
import type { NewsSection, PostSummary } from "@/sanity/lib/types";
import { formatNewsDate, tr } from "../content/text";
import { ui } from "../content/ui";
import { href, sectionHref, type Lang } from "../i18n";
import { ArrowRightIcon } from "./icons";
import { SanityImg } from "./sanity-image";

/**
 * Noticias as a newspaper page in the site's own paper and ink: the lead story large, a second line
 * of up to three stories in ruled columns, then every other story as an index row. The section and
 * date sit under each headline, never above it.
 */

/** A story shown on /en without its English version keeps Spanish as its language, for readers and screen readers. */
export const storyLang = (p: PostSummary, lang: Lang) =>
  lang === "en" && !p.hasEn ? "es" : undefined;

/** Section, date and, on /en, whether the story is in Spanish: the line under every headline. */
export function StoryMeta({
  post,
  lang,
  linkSection = true,
}: {
  post: PostSummary;
  lang: Lang;
  linkSection?: boolean;
}) {
  const t = ui[lang].news;
  const section = post.section ? tr(post.section.title, lang) : "";
  return (
    <p className="story-meta">
      {section &&
        (linkSection && post.section ? (
          <Link
            className="story-section"
            href={sectionHref(lang, post.section.slug)}
          >
            {section}
          </Link>
        ) : (
          <span className="story-section">{section}</span>
        ))}
      <time className="tnum" dateTime={post.publishedAt}>
        {formatNewsDate(post.publishedAt, lang)}
      </time>
      {storyLang(post, lang) && <span className="story-es">{t.inSpanish}</span>}
    </p>
  );
}

function StoryPicture({
  post,
  lang,
  sizes,
  preload,
}: {
  post: PostSummary;
  lang: Lang;
  sizes: string;
  preload?: boolean;
}) {
  if (!post.cover) return null;
  return (
    <div className="story-pic">
      <SanityImg
        image={post.cover}
        alt={tr(post.coverAlt, lang)}
        sizes={sizes}
        fill
        preload={preload}
      />
    </div>
  );
}

/** The story that opens the page: the photo at 3:2 beside a large headline and its dek. */
export function StoryLead({
  post,
  lang,
  level = 2,
}: {
  post: PostSummary;
  lang: Lang;
  level?: 2 | 3;
}) {
  const H = level === 2 ? "h2" : "h3";
  const link = href(lang, "noticias", post.slug);
  return (
    <article
      className={post.cover ? "story-lead" : "story-lead story-lead--text"}
      lang={storyLang(post, lang)}
    >
      {post.cover && (
        <Link
          className="story-lead-pic"
          href={link}
          tabIndex={-1}
          aria-hidden="true"
        >
          <StoryPicture
            post={post}
            lang={lang}
            sizes="(max-width: 900px) 92vw, 58vw"
            preload
          />
        </Link>
      )}
      <div className="story-lead-copy">
        <H className="story-lead-title">
          <Link href={link}>{tr(post.title, lang)}</Link>
        </H>
        <p className="story-dek">{tr(post.excerpt, lang)}</p>
        <StoryMeta post={post} lang={lang} />
      </div>
    </article>
  );
}

/** A story in the second line: photo, headline, meta. */
export function StoryCard({
  post,
  lang,
  level = 3,
}: {
  post: PostSummary;
  lang: Lang;
  level?: 2 | 3;
}) {
  const H = level === 2 ? "h2" : "h3";
  const link = href(lang, "noticias", post.slug);
  return (
    <article className="story-card" lang={storyLang(post, lang)}>
      {post.cover && (
        <Link
          className="story-card-pic"
          href={link}
          tabIndex={-1}
          aria-hidden="true"
        >
          <StoryPicture
            post={post}
            lang={lang}
            sizes="(max-width: 600px) 30vw, (max-width: 1100px) 46vw, 30vw"
          />
        </Link>
      )}
      <div className="story-card-copy">
        <H className="story-card-title">
          <Link href={link}>{tr(post.title, lang)}</Link>
        </H>
        <StoryMeta post={post} lang={lang} />
      </div>
    </article>
  );
}

/** Every other story as a ruled row: date, headline with its dek, section. */
export function StoryRows({
  posts,
  lang,
}: {
  posts: PostSummary[];
  lang: Lang;
}) {
  return (
    <ul className="story-rows">
      {posts.map((p) => (
        <li key={p._id} className="story-row" lang={storyLang(p, lang)}>
          <time className="story-row-date tnum" dateTime={p.publishedAt}>
            {formatNewsDate(p.publishedAt, lang)}
          </time>
          <div className="story-row-copy">
            <h3 className="story-row-title">
              <Link href={href(lang, "noticias", p.slug)}>
                {tr(p.title, lang)}
              </Link>
            </h3>
            <p className="story-row-dek">{tr(p.excerpt, lang)}</p>
          </div>
          <p className="story-row-side">
            {p.section && (
              <Link
                className="story-section"
                href={sectionHref(lang, p.section.slug)}
              >
                {tr(p.section.title, lang)}
              </Link>
            )}
            {storyLang(p, lang) && (
              <span className="story-es">{ui[lang].news.inSpanish}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** The sections she created, as links; the current one is marked. Hidden while there is only one. */
export function SectionNav({
  sections,
  lang,
  current,
}: {
  sections: NewsSection[];
  lang: Lang;
  current?: string;
}) {
  const t = ui[lang].news;
  if (sections.length < 2) return null;
  return (
    <nav className="news-sections" aria-label={t.sections}>
      <ul>
        <li>
          <Link
            href={href(lang, "noticias")}
            aria-current={!current ? "page" : undefined}
          >
            {t.all}
          </Link>
        </li>
        {sections.map((s) => (
          <li key={s._id}>
            <Link
              href={sectionHref(lang, s.slug)}
              aria-current={current === s.slug ? "page" : undefined}
            >
              {tr(s.title, lang)}
              <span className="news-sections-n tnum">{s.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Which story opens the page: the latest one she marked as featured, else the latest. */
export function pickLead(posts: PostSummary[]) {
  return posts.find((p) => p.featured) ?? posts[0];
}

/** The front page of a list of stories: lead, second line, the rest. */
export function NewsFront({
  posts,
  lang,
}: {
  posts: PostSummary[];
  lang: Lang;
}) {
  const t = ui[lang].news;
  const lead = pickLead(posts);
  const others = posts.filter((p) => p !== lead);
  const second = others.slice(0, 3);
  const rest = others.slice(3);
  return (
    <>
      <StoryLead post={lead} lang={lang} />
      {second.length > 0 && (
        <div className="story-second" data-count={second.length}>
          {second.map((p) => (
            <StoryCard key={p._id} post={p} lang={lang} />
          ))}
        </div>
      )}
      {rest.length > 0 && (
        <section className="news-more" aria-labelledby="news-more-title">
          <h2 id="news-more-title" className="list-head">
            {t.more}
          </h2>
          <StoryRows posts={rest} lang={lang} />
        </section>
      )}
    </>
  );
}

/**
 * "Últimas noticias" on the landing as a product newsroom: one bordered grid of cells split by
 * hairlines, the lead story large on the left, the next ones stacked beside it, and a closing cell
 * that leads to every story. Each cell is one link. With a single story the right column holds her
 * sections and the way to all the news, so the grid is never half empty.
 */
export function NewsHome({
  posts,
  lang,
}: {
  posts: PostSummary[];
  lang: Lang;
}) {
  const t = ui[lang].news;
  if (posts.length === 0) return null;
  const lead = pickLead(posts);
  const next = posts.filter((p) => p !== lead).slice(0, 3);
  const sections = new Map<string, { title: string; n: number }>();
  for (const p of posts) {
    if (!p.section) continue;
    const cur = sections.get(p.section.slug);
    sections.set(p.section.slug, {
      title: tr(p.section.title, lang),
      n: (cur?.n ?? 0) + 1,
    });
  }
  const total = (n: number) =>
    n === 1 ? t.count.one : t.count.other.replace("{n}", String(n));
  const leadLink = href(lang, "noticias", lead.slug);
  const showSections = next.length === 0 && sections.size > 0;

  return (
    <section className="block news-home" aria-labelledby="news-home-title">
      <div className="news-home-head">
        <h2 id="news-home-title">{t.homeTitle}</h2>
        <p className="news-home-lede">{t.lede}</p>
      </div>

      <div className="news-bento">
        <article className="nb-cell nb-lead" lang={storyLang(lead, lang)}>
          {lead.cover && (
            <div className="nb-pic">
              <SanityImg
                image={lead.cover}
                alt={tr(lead.coverAlt, lang)}
                sizes="(max-width: 900px) 92vw, 62vw"
                fill
              />
            </div>
          )}
          <div className="nb-body">
            <h3 className="nb-lead-title">
              <Link className="nb-link" href={leadLink}>
                {tr(lead.title, lang)}
              </Link>
            </h3>
            <p className="nb-dek">{tr(lead.excerpt, lang)}</p>
            <StoryMeta post={lead} lang={lang} linkSection={false} />
            <span className="nb-go" aria-hidden="true">
              {t.read}
              <ArrowRightIcon />
            </span>
          </div>
        </article>

        {/* Beside the lead: the next stories (or her sections), then the way to all, which takes the rest. */}
        <div className="nb-side">
          {next.map((p) => (
            <article
              key={p._id}
              className="nb-cell nb-item"
              lang={storyLang(p, lang)}
            >
              <div className="nb-body">
                <h3 className="nb-title">
                  <Link
                    className="nb-link"
                    href={href(lang, "noticias", p.slug)}
                  >
                    {tr(p.title, lang)}
                  </Link>
                </h3>
                <StoryMeta post={p} lang={lang} linkSection={false} />
              </div>
              {p.cover && (
                <div className="nb-thumb">
                  <SanityImg
                    image={p.cover}
                    alt=""
                    sizes="(max-width: 900px) 30vw, 10vw"
                    fill
                  />
                </div>
              )}
            </article>
          ))}

          {showSections && (
            <nav className="nb-cell nb-sections" aria-label={t.sections}>
              <p className="nb-label">{t.sections}</p>
              <ul>
                {[...sections].map(([slug, s]) => (
                  <li key={slug}>
                    <Link href={sectionHref(lang, slug)}>
                      <span>{s.title}</span>
                      <span className="nb-count tnum">{s.n}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="nb-cell nb-all">
            <p className="nb-label tnum">{total(posts.length)}</p>
            <Link className="nb-link nb-all-link" href={href(lang, "noticias")}>
              {t.homeAll}
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
