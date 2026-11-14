import Link from "next/link";
import type { Offer } from "@/sanity/lib/types";
import { tr } from "../content/text";
import { ui } from "../content/ui";
import { href, type Lang } from "../i18n";
import { ArrowIcon, ArrowRightIcon } from "./icons";

/** A course's own page, when it has one. */
export const offerHref = (lang: Lang, o: Pick<Offer, "slug">) => (o.slug ? href(lang, "cursos", o.slug) : null);

/** Modality and length on one line, e.g. "Online · 4 encuentros". */
export function offerFacts(o: Offer, lang: Lang): string {
  const t = ui[lang].offers;
  return [o.modality ? t.modalities[o.modality] : "", tr(o.duration, lang)].filter(Boolean).join(" · ");
}

/**
 * Sign up or buy: her own link (Hotmart, a store, a form) in a new tab, or the contact form
 * with the course already named when she has none.
 */
export function OfferCta({ offer, lang, className = "btn btn--primary" }: { offer: Offer; lang: Lang; className?: string }) {
  const t = ui[lang].offers;
  const label = tr(offer.buttonLabel, lang) || t.fallbackButton;
  if (offer.url) {
    return (
      <a className={className} href={offer.url} target="_blank" rel="noreferrer">
        {label}
        <ArrowIcon />
      </a>
    );
  }
  const about = encodeURIComponent(tr(offer.title, lang));
  return (
    <Link className={className} href={`${href(lang, "contacto")}?tipo=otros&sobre=${about}`}>
      {label}
      <ArrowRightIcon />
    </Link>
  );
}
