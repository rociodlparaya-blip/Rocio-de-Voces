import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "../../../components/blocks";
import { ArrowIcon } from "../../../components/icons";
import { VocesHome } from "../../../components/voces-home";
import { getAreas, getDemos, getSettings, sortAreas } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { ui } from "../../../content/ui";
import { href, isLang } from "../../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/mis-voces">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].voces;
  return pageMeta({ lang, key: "voces", title: t.title, description: t.lede, settings: await getSettings() });
}

export default async function MisVoces({ params }: PageProps<"/[lang]/mis-voces">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [areaDocs, settings, demos] = await Promise.all([getAreas(), getSettings(), getDemos()]);
  const areas = sortAreas(areaDocs).filter((a) => a.key !== "marcas");

  return (
    <>
      <VocesHome lang={lang} areas={areas} demos={demos} level={1} />

      <p className="brands-line">
        {t.voces.brandsLine}{" "}
        <Link className="link-arrow" href={href(lang, "marcas")}>
          {t.voces.brandsLink}
          <ArrowIcon />
        </Link>
      </p>

      <ContactBand lang={lang} settings={settings} />
    </>
  );
}
