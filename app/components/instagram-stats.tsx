import { Isotipo } from "./blocks";
import type { InstagramShare, InstagramStats } from "@/sanity/lib/types";
import { formatNewsDate } from "../content/text";
import { ui } from "../content/ui";
import type { Lang } from "../i18n";

/**
 * Her Instagram numbers as a small product dashboard, in the grid language of "Últimas noticias":
 * one bordered grid split by hairlines. Four figures on top, her audience below (where her followers
 * are, gender, age). Everything comes from Instagram through the daily sync; a number Instagram did
 * not give is left out, never filled in.
 */

const locale = (lang: Lang) => (lang === "es" ? "es-AR" : "en-US");

// "29,6 mil", as she would say it (es-AR shortens to "k"); "29.6K" in English.
const compact = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === "es" ? "es" : "en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);

const percent = (share: number, lang: Lang, digits = 0) =>
  new Intl.NumberFormat(locale(lang), {
    style: "percent",
    maximumFractionDigits: digits,
  }).format(share);

function countryName(code: string, lang: Lang) {
  try {
    return (
      new Intl.DisplayNames([locale(lang)], { type: "region" }).of(code) ?? code
    );
  } catch {
    return code;
  }
}

function Bars({
  rows,
  label,
}: {
  rows: { name: string; share: number; pct: string }[];
  label: string;
}) {
  const top = Math.max(...rows.map((r) => r.share));
  return (
    <ul className="ig-bars" aria-label={label}>
      {rows.map((r) => (
        <li
          key={r.name}
          style={{ "--p": r.share / top } as React.CSSProperties}
        >
          <span className="ig-bar-name">{r.name}</span>
          <span className="ig-bar-pct tnum">{r.pct}</span>
        </li>
      ))}
    </ul>
  );
}

export function InstagramPanel({
  stats,
  lang,
}: {
  stats: InstagramStats;
  lang: Lang;
}) {
  const t = ui[lang].brands.ig;
  const days = String(stats.periodDays ?? 30);
  const n = (s: string) => s.replace("{n}", days);

  // The four figures, in the order a brand reads them; the next ones step in when one is missing.
  type Figure = { label: string; value: string; sub: string };
  const candidates: (Figure | false)[] = [
    {
      label: t.followers,
      value: compact(stats.followers, lang),
      sub: stats.posts
        ? t.posts.replace("{n}", compact(stats.posts, lang))
        : "",
    },
    stats.reach != null && {
      label: t.reach,
      value: compact(stats.reach, lang),
      sub: n(t.inPeriod),
    },
    stats.reelViews != null && {
      label: t.reelViews,
      value: compact(stats.reelViews, lang),
      sub: t.reelViewsSub,
    },
    stats.engagement != null && {
      label: t.engagement,
      value: percent(stats.engagement / 100, lang, 1),
      sub: t.engagementSub,
    },
    stats.views != null && {
      label: t.views,
      value: compact(stats.views, lang),
      sub: n(t.inPeriod),
    },
    stats.accountsEngaged != null && {
      label: t.accountsEngaged,
      value: compact(stats.accountsEngaged, lang),
      sub: n(t.inPeriod),
    },
  ];
  const figures = candidates.filter((f): f is Figure => Boolean(f)).slice(0, 4);

  const countries = (stats.countries ?? [])
    .slice(0, 4)
    .map((c: InstagramShare) => ({
      name: countryName(c.key, lang),
      share: c.share,
      pct: percent(c.share, lang),
    }));
  const ages = (stats.ages ?? [])
    .filter((a) => a.share >= 0.01)
    .map((a) => ({
      name: a.key.replace("-", "–"),
      share: a.share,
      pct: percent(a.share, lang),
    }));
  const g = stats.gender;
  const genderTotal = g ? g.female + g.male : 0;

  return (
    <div className="ig" data-figures={figures.length}>
      <div className="ig-head">
        <p className="ig-source">
          <Isotipo className="isotipo ig-isotipo" />
          Instagram ·{" "}
          <a
            href={`https://www.instagram.com/${stats.username}/`}
            target="_blank"
            rel="noreferrer"
          >
            @{stats.username}
          </a>
        </p>
        <p className="ig-when">
          {n(t.period)} · {t.updated} {formatNewsDate(stats.syncedAt, lang)}
        </p>
      </div>

      <div className="ig-grid">
        <dl className="ig-figures">
          {figures.map((f) => (
            <div key={f.label} className="ig-cell ig-figure">
              <dt>{f.label}</dt>
              <dd className="ig-value tnum">{f.value}</dd>
              {f.sub && <dd className="ig-sub">{f.sub}</dd>}
            </div>
          ))}
        </dl>

        {(countries.length > 0 || genderTotal > 0 || ages.length > 0) && (
          <div className="ig-audience">
            {countries.length > 0 && (
              <div className="ig-cell ig-countries">
                <p className="ig-label">{t.countries}</p>
                <Bars rows={countries} label={t.countries} />
              </div>
            )}
            {g && genderTotal > 0 && (
              <div className="ig-cell ig-gender">
                <p className="ig-label">{t.gender}</p>
                <div
                  className="ig-split"
                  style={
                    { "--f": g.female / genderTotal } as React.CSSProperties
                  }
                  role="img"
                  aria-label={`${t.women} ${percent(g.female, lang)}, ${t.men} ${percent(g.male, lang)}`}
                />
                <p className="ig-split-legend tnum">
                  <span>
                    <i className="ig-key ig-key--f" aria-hidden="true" />
                    {t.women} {percent(g.female, lang)}
                  </span>
                  <span>
                    <i className="ig-key ig-key--m" aria-hidden="true" />
                    {t.men} {percent(g.male, lang)}
                  </span>
                </p>
              </div>
            )}
            {ages.length > 0 && (
              <div className="ig-cell ig-ages">
                <p className="ig-label">{t.ages}</p>
                <Bars rows={ages} label={t.ages} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
