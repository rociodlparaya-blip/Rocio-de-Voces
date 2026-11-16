import { notFound } from "next/navigation";
import { ContactBand } from "../../../components/blocks";
import { Portfolio } from "../../../components/portfolio";
import { SubHead } from "../../../components/sub-head";
import { AREA_ORDER, getSettings, getWorks, toDemos } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { ui } from "../../../content/ui";
import { isVisual, toItem } from "../../../content/work";
import { isLang } from "../../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/portfolio">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].portfolio;
  return pageMeta({ lang, key: "portfolio", title: t.title, description: t.lede, settings: await getSettings() });
}

export default async function PortfolioPage({ params }: PageProps<"/[lang]/portfolio">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [works, settings] = await Promise.all([getWorks(), getSettings()]);
  const items = works.map((w) => toItem(w, lang)).filter(isVisual);
  const demos = toDemos(works, lang);
  const present = new Set<string>([...items.map((i) => i.area), ...(demos.length ? ["locucion"] : [])]);
  const filters = [
    { value: "all" as const, label: t.portfolio.all },
    ...AREA_ORDER.filter((a) => present.has(a)).map((a) => ({ value: a, label: t.areaNames[a] })),
  ];

  return (
    <>
      <div className="sub">
      <SubHead tono="noche" title={t.portfolio.title} lede={t.portfolio.lede} />
      <section className="sub-cuerpo" aria-label={t.portfolio.title}>
        <Portfolio
          items={items}
          demos={demos}
          filters={filters}
          labels={{
            filter: t.portfolio.filterLabel,
            demos: t.portfolio.demos,
            demosNote: t.area.demosLede,
            empty: t.portfolio.empty,
            count: t.portfolio.count,
            tile: t.player,
            player: { play: t.player.play, pause: t.player.pause, seek: t.player.seek },
          }}
        />
      </section>
      </div>
      <ContactBand lang={lang} settings={settings} />
    </>
  );
}
