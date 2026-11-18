import Link from "next/link";
import { notFound } from "next/navigation";
import type { Offer } from "@/sanity/lib/types";
import { ContactBand } from "../../../components/blocks";
import { EnEscena } from "../../../components/en-escena";
import { ArrowRightIcon } from "../../../components/icons";
import { OfferCta, offerHref } from "../../../components/offers";
import { SanityImg } from "../../../components/sanity-image";
import { SubHead } from "../../../components/sub-head";
import { Picto } from "../../../components/voces-home";
import { getOffers, getSettings } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { paragraphs, tr } from "../../../content/text";
import { ui } from "../../../content/ui";
import { href, isLang } from "../../../i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/cursos">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].offers;
  return pageMeta({ lang, key: "cursos", title: t.title, description: t.lede, settings: await getSettings() });
}

const KIND_ORDER: Offer["kind"][] = ["curso", "hotmart", "asesoria", "ingles", "merch"];

/**
 * Courses, coaching and products as a programme read from top to bottom: each one on its own white
 * sheet, its cover on one side with the kind on a pasted label, and on the other its name, its
 * facts as pictograms, what it is and the two ways in (its page, and signing up).
 */
export default async function Cursos({ params }: PageProps<"/[lang]/cursos">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [all, settings] = await Promise.all([getOffers(), getSettings()]);
  // Her own order first; with none, courses lead and products close.
  const offers = [...all].sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));

  return (
    <>
      <div className="sub">
        <SubHead tono="sol" title={t.offers.title} lede={t.offers.lede} />

        {offers.length === 0 ? (
          <section className="sub-cuerpo sub-vacio">
            <p>{t.offers.empty}</p>
            <Link className="pill pill--primary" href={`${href(lang, "contacto")}?tipo=otros`}>
              {t.home.write}
              <ArrowRightIcon />
            </Link>
          </section>
        ) : (
          <ul className="sub-cuerpo cur-lista">
            {offers.map((o) => {
              const title = tr(o.title, lang);
              const page = offerHref(lang, o);
              const [desc] = paragraphs(o.description, lang);
              const price = tr(o.price, lang);
              return (
                <li key={o._id} className="cur">
                  <div className="cur-portada">
                    {o.image && <SanityImg image={o.image} alt={tr(o.imageAlt, lang) || title} sizes="(max-width: 900px) 92vw, 44vw" fill contain />}
                    <span className="cur-etiqueta">{t.offers.kind[o.kind]}</span>
                  </div>
                  <div className="cur-cuerpo">
                    <h2 className="cur-titulo">{page ? <Link href={page}>{title}</Link> : title}</h2>
                    <ul className="cur-datos">
                      {o.modality && (
                        <li>
                          <span className="voz-oficio-icono">
                            <Picto name={o.modality === "online" ? "pantalla" : "lugar"} />
                          </span>
                          {t.offers.modalities[o.modality]}
                        </li>
                      )}
                      {tr(o.duration, lang) && (
                        <li>
                          <span className="voz-oficio-icono">
                            <Picto name="reloj" />
                          </span>
                          {tr(o.duration, lang)}
                        </li>
                      )}
                    </ul>
                    {desc && <p className="cur-desc">{desc}</p>}
                    <div className="cur-pie">
                      {page && (
                        <Link className="pill pill--primary" href={page}>
                          {o.kind === "curso" || o.kind === "hotmart" ? t.offers.see : t.offers.seeOther}
                          <ArrowRightIcon />
                        </Link>
                      )}
                      <OfferCta offer={o} lang={lang} className={page ? "pill" : "pill pill--primary"} />
                      {price && <p className="cur-precio tnum">{price}</p>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <ContactBand lang={lang} settings={settings} tipo="otros" />
      <EnEscena selector=".cur" />
    </>
  );
}
