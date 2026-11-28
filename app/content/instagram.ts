/**
 * Her Instagram numbers, read straight from Instagram (the same source her Beacons media kit uses).
 * Runs only on the server, from the daily sync route. Works with either token Meta hands out:
 * - Instagram Login (starts with "IG"): read from graph.instagram.com, lasts 60 days, renewed here.
 * - Facebook Login (starts with "EAA"): read from graph.facebook.com through the Facebook page linked
 *   to her Instagram. A page token made from a long-lived user token never expires.
 *
 * Every call is made on its own so one metric Meta has not enabled for her account (or renamed) does
 * not cost the others: what fails is left out and the rest is still saved.
 */

const VERSION = "v27.0";

/** Instagram Login tokens start with "IG"; anything else is a Facebook Login (user or page) token. */
export const isInstagramLoginToken = (token: string) => token.startsWith("IG");
const apiFor = (token: string) =>
  isInstagramLoginToken(token) ? "https://graph.instagram.com" : "https://graph.facebook.com";
const DAY = 86_400;
/** The window every number covers, as on her media kit. */
export const PERIOD_DAYS = 30;

type Share = { key: string; share: number };

export type InstagramSnapshot = {
  username: string;
  followers: number;
  posts: number | null;
  /** Unique accounts that saw her content in the period. */
  reach: number | null;
  views: number | null;
  accountsEngaged: number | null;
  interactions: number | null;
  /** Average views of her reels published in the period (or her latest reels). */
  reelViews: number | null;
  /** Average likes and comments per post in the period, over her followers, in percent. */
  engagement: number | null;
  countries: Share[];
  cities: Share[];
  ages: Share[];
  gender: { female: number; male: number } | null;
  periodDays: number;
  syncedAt: string;
};

class MetaError extends Error {}

/** One GET to the Instagram API. Errors carry Meta's message only, never the URL (it holds the token). */
async function get<T>(
  path: string,
  params: Record<string, string | number | undefined>,
  token: string,
): Promise<T> {
  const url = new URL(`${apiFor(token)}/${VERSION}/${path}`);
  for (const [k, v] of Object.entries(params))
    if (v !== undefined) url.searchParams.set(k, String(v));
  url.searchParams.set("access_token", token);
  const res = await fetch(url, { cache: "no-store" });
  const body = (await res.json().catch(() => ({}))) as {
    error?: { message?: string; code?: number };
  } & T;
  if (!res.ok || body.error) {
    throw new MetaError(
      `Instagram ${path.split("/").pop()}: ${body.error?.message ?? res.status}`,
    );
  }
  return body;
}

type TotalValue = {
  data?: { name: string; total_value?: { value?: number } }[];
};
type Breakdown = {
  data?: {
    total_value?: {
      breakdowns?: {
        results?: { dimension_values: string[]; value: number }[];
      }[];
    };
  }[];
};
type Media = {
  data?: {
    id: string;
    media_product_type?: string;
    timestamp: string;
    like_count?: number;
    comments_count?: number;
  }[];
};

/** A total over the last PERIOD_DAYS days, or null when Meta does not give it. */
async function total(id: string, metric: string, token: string, until: number) {
  const r = await get<TotalValue>(
    `${id}/insights`,
    {
      metric,
      period: "day",
      metric_type: "total_value",
      since: until - PERIOD_DAYS * DAY,
      until,
    },
    token,
  );
  const v = r.data?.[0]?.total_value?.value;
  return typeof v === "number" ? v : null;
}

/** Her followers split by one dimension, as shares of the total. Tries the timeframes Meta has used. */
async function demographics(
  id: string,
  breakdown: string,
  token: string,
): Promise<Share[]> {
  let last: unknown;
  for (const timeframe of ["this_month", "last_30_days", undefined]) {
    try {
      const r = await get<Breakdown>(
        `${id}/insights`,
        {
          metric: "follower_demographics",
          period: "lifetime",
          metric_type: "total_value",
          breakdown,
          timeframe,
        },
        token,
      );
      const rows = r.data?.[0]?.total_value?.breakdowns?.[0]?.results ?? [];
      const sum = rows.reduce((n, row) => n + row.value, 0);
      if (!sum) return [];
      return rows
        .map((row) => ({
          key: row.dimension_values[0],
          share: row.value / sum,
        }))
        .sort((a, b) => b.share - a.share);
    } catch (e) {
      last = e;
    }
  }
  throw last;
}

const settle = async <T>(
  p: Promise<T>,
  errors: string[],
  fallback: T,
): Promise<T> => {
  try {
    return await p;
  } catch (e) {
    errors.push(e instanceof Error ? e.message : String(e));
    return fallback;
  }
};

type Account = { id: string; username: string; followers_count: number; media_count?: number };
const ACCOUNT_FIELDS = "id,username,followers_count,media_count";

/** Her Instagram account: herself with an Instagram token, the page's linked account with a Facebook one. */
async function account(token: string): Promise<Account> {
  if (isInstagramLoginToken(token)) {
    const me = await get<Account & { user_id: string }>(
      "me",
      { fields: "user_id,username,followers_count,media_count" },
      token,
    );
    return { ...me, id: me.user_id };
  }
  const linked = `instagram_business_account{${ACCOUNT_FIELDS}}`;
  // A page token: "me" is the page itself.
  const page = await get<{ instagram_business_account?: Account }>("me", { fields: linked }, token).catch(
    () => null,
  );
  if (page?.instagram_business_account) return page.instagram_business_account;
  // A user token: the first page she manages that has an Instagram account linked.
  const pages = await get<{ data?: { instagram_business_account?: Account }[] }>(
    "me/accounts",
    { fields: linked },
    token,
  );
  const found = pages.data?.find((p) => p.instagram_business_account)?.instagram_business_account;
  if (!found)
    throw new MetaError(
      "Instagram: ninguna página de Facebook de este token tiene una cuenta de Instagram profesional vinculada.",
    );
  return found;
}

/** Everything the site shows, in one snapshot, plus what could not be read. */
export async function readInstagram(
  token: string,
  now = new Date(),
): Promise<{ snapshot: InstagramSnapshot; errors: string[] }> {
  const errors: string[] = [];
  const me = await account(token);
  const id = me.id;
  const until = Math.floor(now.getTime() / 1000);

  const [
    reach,
    views,
    accountsEngaged,
    interactions,
    countries,
    cities,
    ages,
    genders,
    media,
  ] = await Promise.all([
    settle(total(id, "reach", token, until), errors, null),
    settle(total(id, "views", token, until), errors, null),
    settle(total(id, "accounts_engaged", token, until), errors, null),
    settle(total(id, "total_interactions", token, until), errors, null),
    settle(demographics(id, "country", token), errors, []),
    settle(demographics(id, "city", token), errors, []),
    settle(demographics(id, "age", token), errors, []),
    settle(demographics(id, "gender", token), errors, []),
    settle(
      get<Media>(
        `${id}/media`,
        {
          fields: "id,media_product_type,timestamp,like_count,comments_count",
          limit: 50,
        },
        token,
      ),
      errors,
      { data: [] },
    ),
  ]);

  // Posts of the period; if she published little, her latest twelve, so one post does not decide it.
  const all = media.data ?? [];
  const since = now.getTime() - PERIOD_DAYS * DAY * 1000;
  const recent = all.filter((m) => Date.parse(m.timestamp) >= since);
  const sample = recent.length >= 3 ? recent : all.slice(0, 12);

  const engagement =
    sample.length > 0 && me.followers_count > 0
      ? (sample.reduce(
          (n, m) => n + (m.like_count ?? 0) + (m.comments_count ?? 0),
          0,
        ) /
          sample.length /
          me.followers_count) *
        100
      : null;

  const reels = sample
    .filter((m) => m.media_product_type === "REELS")
    .slice(0, 12);
  const reelCounts = await Promise.all(
    reels.map((r) =>
      settle(
        get<TotalValue & { data?: { values?: { value: number }[] }[] }>(
          `${r.id}/insights`,
          { metric: "views" },
          token,
        ).then(
          (x) =>
            x.data?.[0]?.values?.[0]?.value ??
            x.data?.[0]?.total_value?.value ??
            null,
        ),
        errors,
        null,
      ),
    ),
  );
  const counted = reelCounts.filter((n): n is number => typeof n === "number");
  const reelViews = counted.length
    ? counted.reduce((a, b) => a + b, 0) / counted.length
    : null;

  const g = Object.fromEntries(genders.map((s) => [s.key, s.share]));
  const gender = genders.length ? { female: g.F ?? 0, male: g.M ?? 0 } : null;

  return {
    snapshot: {
      username: me.username,
      followers: me.followers_count,
      posts: me.media_count ?? null,
      reach,
      views,
      accountsEngaged,
      interactions,
      reelViews: reelViews === null ? null : Math.round(reelViews),
      engagement:
        engagement === null ? null : Math.round(engagement * 100) / 100,
      countries: countries.slice(0, 6),
      cities: cities.slice(0, 6),
      ages: ages.sort((a, b) => a.key.localeCompare(b.key)),
      gender,
      periodDays: PERIOD_DAYS,
      syncedAt: now.toISOString(),
    },
    errors: [...new Set(errors)],
  };
}

/**
 * A long-lived Instagram token lasts 60 days; refreshing it gives another 60. Meta refuses tokens
 * younger than a day, which only means the current one is kept.
 */
export async function refreshToken(token: string) {
  const url = new URL("https://graph.instagram.com/refresh_access_token");
  url.searchParams.set("grant_type", "ig_refresh_token");
  url.searchParams.set("access_token", token);
  const res = await fetch(url, { cache: "no-store" });
  const body = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: { message?: string };
  };
  if (!res.ok || !body.access_token)
    throw new MetaError(
      `Instagram refresh: ${body.error?.message ?? res.status}`,
    );
  return { token: body.access_token, expiresIn: body.expires_in ?? 60 * DAY };
}
