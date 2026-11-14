import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand } from "../../../components/blocks";
import { ArrowRightIcon } from "../../../components/icons";
import { OfferCta, offerFacts, offerHref } from "../../../components/offers";
import { SanityImg } from "../../../components/sanity-image";
import { getOffers, getSettings } from "../../../content/data";
import { pageMeta } from "../../../content/meta";
import { paragraphs, tr } from "../../../content/text";
import { ui } from "../../../content/ui";
import { href, isLang } from "../../../i18n";
import type { Offer } from "@/sanity/lib/types";

export async function generateMetadata({ params }: PageProps<"/[lang]/cursos">) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang].offers;
  return pageMeta({ lang, key: "cursos", title: t.title, description: t.lede, settings: await getSettings() });
}

const KIND_ORDER: Offer["kind"][] = ["curso", "hotmart", "asesoria", "ingles", "merch"];

export default async function Cursos({ params }: PageProps<"/[lang]/cursos">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = ui[lang];
  const [offers, settings] = await Promise.all([getOffers(), getSettings()]);
  const groups = KIND_ORDER.map((k) => ({ k, items: offers.filter((o) => o.kind === k) })).filter((g) => g.items.length);

  return (
    <>
      <header className="page-head">
        <h1>{t.offers.title}</h1>
        <p className="lede">{t.offers.lede}</p>
      </header>

      {groups.length === 0 ? (
        <section className="block block--tight">
          <p className="empty">{t.offers.empty}</p>
          <Link className="btn btn--primary" href={`${href(lang, "contacto")}?tipo=otros`}>
            {t.home.write}
            <ArrowRightIcon />
          </Link>
        </section>
      ) : (
        groups.map((g) => (
          <section key={g.k} className="block offers-group" aria-labelledby={`offers-${g.k}`}>
            <h2 id={`offers-${g.k}`} className="list-head">
              {t.offers.kinds[g.k]}
            </h2>
            {g.items.map((o, i) => {
              const title = tr(o.title, lang);
              const page = offerHref(lang, o);
              const facts = offerFacts(o, lang);
              return (
                <article key={o._id} className={`service${i % 2 ? " service--flip" : ""}`} aria-labelledby={`offer-${o._id}`}>
                  <div className="service-copy">
                    <h3 id={`offer-${o._id}`}>{page ? <Link href={page}>{title}</Link> : title}</h3>
                    {facts && <p className="offer-facts">{facts}</p>}
                    {paragraphs(o.description, lang).map((p) => (
                      <p key={p} className="service-body">
                        {p}
                      </p>
                    ))}
                    {tr(o.price, lang) && <p className="price tnum">{tr(o.price, lang)}</p>}
                    <div className="actions">
                      {page ? (
                        <Link className="btn btn--primary" href={page}>
                          {t.offers.see}
                          <ArrowRightIcon />
                        </Link>
                      ) : (
                        <OfferCta offer={o} lang={lang} />
                      )}
                    </div>
                  </div>
                  {o.image &&
                    (page ? (
                      <Link className="service-media service-photo offer-photo" href={page} tabIndex={-1} aria-hidden>
                        <SanityImg image={o.image} alt="" sizes="(max-width: 900px) 92vw, 50vw" fill />
                      </Link>
                    ) : (
                      <figure className="service-media service-photo">
                        <SanityImg image={o.image} alt={tr(o.imageAlt, lang) || title} sizes="(max-width: 900px) 92vw, 50vw" fill />
                      </figure>
                    ))}
                </article>
              );
            })}
          </section>
        ))
      )}

      <ContactBand lang={lang} settings={settings} tipo="otros" />
    </>
  );
}
