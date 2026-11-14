import { cacheTag } from "next/cache";
import { fetchContent, sanityFetch } from "@/sanity/lib/live";
import {
  ABOUT_QUERY,
  AREAS_QUERY,
  AREA_QUERY,
  DEMOS_QUERY,
  FEATURED_WORKS_QUERY,
  FLAGS_QUERY,
  INSTAGRAM_QUERY,
  NEWS_SECTIONS_QUERY,
  OFFERS_QUERY,
  OFFER_QUERY,
  OFFER_SLUGS_QUERY,
  OUTLETS_QUERY,
  POSTS_QUERY,
  POST_QUERY,
  POST_SLUGS_QUERY,
  SETTINGS_QUERY,
  WORKS_BY_AREA_QUERY,
  WORKS_QUERY,
} from "@/sanity/lib/queries";
import type { About, Area, AreaKey, InstagramStats, NewsSection, Offer, OfferDetail, Outlet, Post, PostSummary, Settings, SiteFlags, Work } from "@/sanity/lib/types";
import type { Lang } from "../i18n";
import type { Demo } from "../components/demos";
import { INSTAGRAM_TAG } from "./instagram-tag";
import { tr } from "./text";
import { ui } from "./ui";

export const getSettings = () => fetchContent<Settings | null>(SETTINGS_QUERY);
export const getFlags = () => fetchContent<SiteFlags>(FLAGS_QUERY);
export const getAreas = () => fetchContent<Area[]>(AREAS_QUERY);
export const getArea = (key: AreaKey) => fetchContent<Area | null>(AREA_QUERY, { id: `area-${key}` });
export const getWorks = () => fetchContent<Work[]>(WORKS_QUERY);
export const getWorksByArea = (area: AreaKey) => fetchContent<Work[]>(WORKS_BY_AREA_QUERY, { area });
export const getFeaturedWorks = () => fetchContent<Work[]>(FEATURED_WORKS_QUERY);
export const getDemos = () => fetchContent<Work[]>(DEMOS_QUERY);
export const getAbout = () => fetchContent<About | null>(ABOUT_QUERY);
export const getOutlets = () => fetchContent<Outlet[]>(OUTLETS_QUERY);
export const getOffers = () => fetchContent<Offer[]>(OFFERS_QUERY);
export const getOffer = (slug: string) => fetchContent<OfferDetail | null>(OFFER_QUERY, { slug });
export const getOfferSlugs = () => fetchContent<{ slug: string }[]>(OFFER_SLUGS_QUERY);
export const getPosts = () => fetchContent<PostSummary[]>(POSTS_QUERY);
export const getPost = (slug: string) => fetchContent<Post | null>(POST_QUERY, { slug });
export const getPostSlugs = () => fetchContent<{ slug: string }[]>(POST_SLUGS_QUERY);
/**
 * Her Instagram numbers. Cached on their own tag as well as Sanity's, because the daily sync writes
 * them with nobody on the site to pass the change on; the sync expires this tag itself.
 */
export async function getInstagram() {
  "use cache";
  cacheTag(INSTAGRAM_TAG);
  const { data } = await sanityFetch({ query: INSTAGRAM_QUERY, perspective: "published", stega: false });
  return data as InstagramStats | null;
}

/** The Instagram numbers when Marcas shows them: synced at least once and not switched off. */
export function brandStats(marcas: Area | undefined | null, stats: InstagramStats | null) {
  return marcas && marcas.showInstagram !== false && stats?.followers ? stats : null;
}

export const getNewsSections = () => fetchContent<NewsSection[]>(NEWS_SECTIONS_QUERY);

export const AREA_ORDER: AreaKey[] = ["periodismo", "locucion", "conduccion", "marcas"];

export function sortAreas(areas: Area[]) {
  return [...areas].sort((a, b) => AREA_ORDER.indexOf(a.key) - AREA_ORDER.indexOf(b.key));
}

/** Audio works as player rows: the category (or the area) leads, in her italic. */
export function toDemos(works: Work[], lang: Lang): Demo[] {
  const t = ui[lang];
  return works
    .filter((w) => w.format === "audio" && w.audioUrl)
    .map((w) => ({
      id: w._id,
      src: w.audioUrl!,
      kind: w.voiceCategory ? t.voiceCategories[w.voiceCategory] : t.formats.audio,
      title: tr(w.title, lang),
      credits: tr(w.credits, lang),
    }));
}

export const EMAIL_FALLBACK = "rociodevoces.contenido@gmail.com";
