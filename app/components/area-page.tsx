import { notFound } from "next/navigation";
import type { AreaKey } from "@/sanity/lib/types";
import { brandStats, getArea, getAreas, getInstagram, getOutlets, getSettings, getWorksByArea, sortAreas } from "../content/data";
import { pageMeta } from "../content/meta";
import { tr } from "../content/text";
import { isLang, type RouteKey } from "../i18n";
import { AreaView } from "./area-view";

type Props = { params: Promise<{ lang: string }> };

/** The route files of the four areas share this: metadata and page, keyed by area. */
export function makeAreaPage(key: AreaKey) {
  async function generateMetadata({ params }: Props) {
    const { lang } = await params;
    if (!isLang(lang)) return {};
    const [area, settings] = await Promise.all([getArea(key), getSettings()]);
    return pageMeta({
      lang,
      key: key as RouteKey,
      title: tr(area?.title, lang),
      description: tr(area?.summary, lang),
      settings,
    });
  }

  async function Page({ params }: Props) {
    const { lang } = await params;
    if (!isLang(lang)) notFound();
    const [area, works, areas, outlets, settings, instagram] = await Promise.all([
      getArea(key),
      getWorksByArea(key),
      getAreas(),
      getOutlets(),
      getSettings(),
      key === "marcas" ? getInstagram() : null,
    ]);
    if (!area) notFound();
    return (
      <AreaView
        lang={lang}
        area={area}
        works={works}
        areas={sortAreas(areas)}
        outlets={outlets}
        settings={settings}
        instagram={brandStats(area, instagram ?? (key === "marcas" ? { username: "rociodevoces", followers: 29600, posts: 551, reach: 276900, views: 665700, accountsEngaged: 27000, interactions: 12500, reelViews: 47300, engagement: 2.7, countries: [{ key: "AR", share: 0.797 }, { key: "US", share: 0.05 }, { key: "ES", share: 0.027 }, { key: "MX", share: 0.014 }], cities: [], ages: [{ key: "18-24", share: 0.099 }, { key: "25-34", share: 0.203 }, { key: "35-44", share: 0.213 }, { key: "45-54", share: 0.217 }, { key: "55-64", share: 0.156 }, { key: "65+", share: 0.112 }], gender: { female: 0.552, male: 0.448 }, periodDays: 30, syncedAt: "2026-11-08T10:00:00Z" } : null))}
      />
    );
  }

  return { generateMetadata, Page };
}
