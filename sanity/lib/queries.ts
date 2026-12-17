import { defineQuery } from "next-sanity";

const WORK_FIELDS = /* groq */ `
  _id, title, area, format, voiceCategory, youtubeUrl, url, image, imageAlt, credits, description, languages, date, featured,
  "videoUrl": videoFile.asset->url,
  "audioUrl": audioFile.asset->url
`;

const WORK_ORDER = /* groq */ `| order(coalesce(order, 999) asc, date desc, _createdAt desc)`;

export const SETTINGS_QUERY = defineQuery(`*[_id == "settings"][0]{
  tagline, heroImage, heroImageAlt, "heroVideoUrl": heroVideo.asset->url,
  presentation, presentationImage, presentationImageAlt, email, socials, seoDescription
}`);

export const FLAGS_QUERY = defineQuery(`{
  "offers": count(*[_type == "offer" && defined(title.es)]),
  "posts": count(*[_type == "post" && defined(slug.current) && defined(section._ref) && defined(publishedAt)])
}`);

const AREA_FIELDS = /* groq */ `
  key, title, concept, summary, intro, audience, services, languages, equipment, image, imageAlt, imageCaption,
  "highlight": highlight{ title, body, video, image, imageAlt, url, linkLabel, "work": work->{${WORK_FIELDS}} },
  metrics, mediaKitUrl, showInstagram,
  "pieces": pieces[]->{${WORK_FIELDS}}
`;

export const AREAS_QUERY = defineQuery(`*[_type == "area" && defined(key)]{${AREA_FIELDS}}`);

export const AREA_QUERY = defineQuery(`*[_id == $id][0]{${AREA_FIELDS}}`);

export const WORKS_QUERY = defineQuery(`*[_type == "work"]${WORK_ORDER}{${WORK_FIELDS}}`);

export const WORKS_BY_AREA_QUERY = defineQuery(`*[_type == "work" && area == $area]${WORK_ORDER}{${WORK_FIELDS}}`);

export const FEATURED_WORKS_QUERY = defineQuery(`*[_type == "work" && featured == true]${WORK_ORDER}{${WORK_FIELDS}}`);

export const DEMOS_QUERY = defineQuery(
  `*[_type == "work" && format == "audio" && defined(audioFile.asset)]${WORK_ORDER}{${WORK_FIELDS}}`,
);

export const ABOUT_QUERY = defineQuery(`*[_id == "about"][0]{heading, body, quote, portrait, portraitAlt, milestones[]{_key, year, ongoing, kind, title, detail}, formation}`);

export const OUTLETS_QUERY = defineQuery(
  `*[_type == "outlet"] | order(coalesce(order, 999) asc, name asc){_id, name, role, period, medium, kind, area}`,
);

// Cursos y productos. Each one with a page has an address; the list only needs the card's fields.
const PUBLISHED_OFFER = /* groq */ `_type == "offer" && defined(title.es)`;

const OFFER_SUMMARY = /* groq */ `
  _id, kind, title, "slug": slug.current, description, image, imageAlt, price, url, buttonLabel, modality, duration
`;

export const OFFERS_QUERY = defineQuery(`*[${PUBLISHED_OFFER}] | order(coalesce(order, 999) asc){${OFFER_SUMMARY}}`);

export const OFFER_QUERY = defineQuery(`*[${PUBLISHED_OFFER} && slug.current == $slug][0]{
  ${OFFER_SUMMARY}, schedule, place, audience, outcomes, program[]{_key, title, detail}, includes, body, _updatedAt,
  "others": *[${PUBLISHED_OFFER} && defined(slug.current) && slug.current != $slug]
    | order((kind == ^.kind) desc, coalesce(order, 999) asc)[0...3]{${OFFER_SUMMARY}}
}`);

export const OFFER_SLUGS_QUERY = defineQuery(`*[${PUBLISHED_OFFER} && defined(slug.current)]{"slug": slug.current}`);

// Noticias. Only stories filed in a section are shown; "hasEn" says whether she wrote the English version.
const PUBLISHED_POST = /* groq */ `_type == "post" && defined(slug.current) && defined(section._ref) && defined(publishedAt)`;

const POST_SUMMARY = /* groq */ `
  _id, title, "slug": slug.current, publishedAt, featured, excerpt, cover, coverAlt,
  "hasEn": length(coalesce(title.en, "")) > 0,
  "section": section->{ title, "slug": slug.current }
`;

export const POSTS_QUERY = defineQuery(`*[${PUBLISHED_POST}] | order(publishedAt desc)[0...200]{${POST_SUMMARY}}`);

export const POST_QUERY = defineQuery(`*[${PUBLISHED_POST} && slug.current == $slug][0]{
  ${POST_SUMMARY}, coverCaption, coverCredit, body, _updatedAt,
  "related": *[${PUBLISHED_POST} && slug.current != $slug] | order((section._ref == ^.section._ref) desc, publishedAt desc)[0...3]{${POST_SUMMARY}}
}`);

export const POST_SLUGS_QUERY = defineQuery(`*[${PUBLISHED_POST}] | order(publishedAt desc){"slug": slug.current}`);

/** Sections that have at least one story, in her order. */
export const NEWS_SECTIONS_QUERY = defineQuery(`*[_type == "newsSection" && defined(slug.current)]{
  _id, title, "slug": slug.current, description, order,
  "count": count(*[${PUBLISHED_POST} && section._ref == ^._id])
}[count > 0] | order(coalesce(order, 999) asc, title.es asc)`);

/** Her Instagram numbers, typed monthly in the panel; percentages there, fractions here. */
export const INSTAGRAM_QUERY = defineQuery(`*[_id == "instagramStats"][0]{
  username, followers, posts, reach, views, accountsEngaged, interactions, reelViews, engagement,
  "countries": countries[]{key, "share": share / 100}, "ages": ages[]{key, "share": share / 100},
  "gender": gender{"female": coalesce(female, 0) / 100, "male": coalesce(male, 0) / 100},
  periodDays, "syncedAt": _updatedAt
}`);
