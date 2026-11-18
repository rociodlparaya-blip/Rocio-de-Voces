import { notFound } from "next/navigation";
import { CotizarMarca } from "../../../components/cotizar-marca";
import { EMAIL_FALLBACK, getSettings } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { ui } from "../../../content/ui";
import { isLang } from "../../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/cotizar-marca">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].quote;
  return pageMeta({ lang, key: "cotizarMarca", title: t.metaTitle, description: t.lede, settings: await getSettings() });
}

/** The quote for brands: the "Pedir una cotización" button of the Marcas page lands here. */
export default async function CotizarMarcaPage({ params }: PageProps<"/[lang]/cotizar-marca">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang].quote;
  const settings = await getSettings();
  const email = settings?.email || EMAIL_FALLBACK;

  return (
    <div className="cq">
      <section className="cq-panel" aria-labelledby="cq-title">
        <h1 id="cq-title" className="cq-titulo">
          {t.title}
        </h1>
        <p className="cq-lede">{t.lede}</p>
        <CotizarMarca to={email} labels={t} />
      </section>
    </div>
  );
}
