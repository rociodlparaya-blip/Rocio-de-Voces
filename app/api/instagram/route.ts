import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { writeClient } from "@/sanity/lib/write";
import { isInstagramLoginToken, readInstagram, refreshToken } from "../../content/instagram";
import { INSTAGRAM_TAG } from "../../content/instagram-tag";

/**
 * The daily Instagram sync, run by a Vercel cron (vercel.json). It renews her Instagram token when it
 * is a week old, reads her numbers and saves them as the `instagramStats` document, which the site
 * shows in "¿Sos una marca?" and on /marcas.
 *
 * Only Instagram Login tokens are renewed; a Facebook page token never expires (see content/instagram.ts).
 *
 * The token lives in two places: INSTAGRAM_ACCESS_TOKEN (the one she generated) and, once renewed, a
 * private Sanity document (an id with a dot is never public). A new env token always wins, so pasting
 * a fresh one in Vercel is enough to reconnect.
 */

const SECRET_ID = "secrets.instagram";
const STATS_ID = "instagramStats";
const WEEK = 7 * 86_400_000;

type Stored = {
  token?: string;
  seed?: string;
  refreshedAt?: string;
  expiresAt?: string;
};

const fingerprint = (s: string) =>
  createHash("sha256").update(s).digest("hex").slice(0, 16);

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

export async function GET(request: Request) {
  if (!authorized(request))
    return Response.json(
      { ok: false, error: "No autorizado." },
      { status: 401 },
    );

  const envToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!envToken)
    return Response.json(
      { ok: false, error: "Falta INSTAGRAM_ACCESS_TOKEN." },
      { status: 500 },
    );

  const sanity = writeClient();
  const seed = fingerprint(envToken);
  const stored = await sanity.getDocument<Stored & { _id: string }>(SECRET_ID);
  // The renewed token, unless she has pasted a new one in Vercel since.
  let token = stored?.seed === seed && stored.token ? stored.token : envToken;
  const lastRefresh =
    stored?.seed === seed && stored.refreshedAt
      ? Date.parse(stored.refreshedAt)
      : 0;
  const notes: string[] = [];

  if (isInstagramLoginToken(token) && Date.now() - lastRefresh > WEEK) {
    try {
      const fresh = await refreshToken(token);
      token = fresh.token;
      await sanity.createOrReplace({
        _id: SECRET_ID,
        _type: "instagramToken",
        token,
        seed,
        refreshedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + fresh.expiresIn * 1000).toISOString(),
      });
    } catch (e) {
      // A token younger than a day cannot be renewed yet; it still works.
      notes.push(e instanceof Error ? e.message : String(e));
    }
  }

  try {
    const { snapshot, errors } = await readInstagram(token);
    const keyed = (rows: { key: string; share: number }[]) =>
      rows.map((r) => ({ _key: r.key.replace(/[^\w-]/g, "_"), ...r }));
    await sanity.createOrReplace({
      _id: STATS_ID,
      _type: "instagramStats",
      ...snapshot,
      countries: keyed(snapshot.countries),
      cities: keyed(snapshot.cities),
      ages: keyed(snapshot.ages),
    });
    revalidateTag(INSTAGRAM_TAG, "max");
    return Response.json({
      ok: true,
      username: snapshot.username,
      followers: snapshot.followers,
      syncedAt: snapshot.syncedAt,
      missing: [...notes, ...errors],
    });
  } catch (e) {
    // The last saved numbers stay on the site.
    return Response.json(
      { ok: false, error: e instanceof Error ? e.message : String(e), notes },
      { status: 502 },
    );
  }
}
