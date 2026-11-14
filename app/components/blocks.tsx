import Link from "next/link";
import type { Area, Settings, SiteFlags, Social } from "@/sanity/lib/types";
import { EMAIL_FALLBACK } from "../content/data";
import { tr } from "../content/text";
import { BRAND, ui } from "../content/ui";
import { href, type Lang, type RouteKey } from "../i18n";
import { CopyEmail } from "./copy-email";
import { Figura } from "./figura";
import { ArrowIcon, ArrowRightIcon } from "./icons";

const SOCIAL_NAMES: Record<string, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  facebook: "Facebook",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  soundcloud: "SoundCloud",
  mediakit: "Media kit",
  otra: "Web",
};

export const socialName = (platform: string) => SOCIAL_NAMES[platform] ?? platform;

/** The email split before the @ so it can break there on a phone. */
function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}

export function SocialList({ socials, className = "socials" }: { socials: Social[]; className?: string }) {
  return (
    <ul className={className}>
      {socials.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noreferrer">
            <strong>{socialName(s.platform)}</strong>
            <span>{s.handle}</span>
            <ArrowIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The enhanced contact band: an invitation, proposal category chips, email, and quick-start actions. */
export function ContactBand({
  lang,
  settings,
  tipo,
  title,
  lede,
}: {
  lang: Lang;
  settings: Settings | null;
  tipo?: string;
  title?: string;
  lede?: string;
}) {
  const t = ui[lang].contact;
  const formTypes = ui[lang].form.types;
  const email = settings?.email || EMAIL_FALLBACK;
  const formHref = `${href(lang, "contacto")}${tipo ? `?tipo=${tipo}` : ""}`;

  const proposalKeys: { key: keyof typeof formTypes; label: string }[] = [
    { key: "periodismo", label: formTypes.periodismo },
    { key: "locucion", label: formTypes.locucion },
    { key: "conduccion", label: formTypes.conduccion },
    { key: "marcas", label: formTypes.marcas },
    { key: "otros", label: formTypes.otros },
  ];

  return (
    <section className="contacto" aria-labelledby="contacto-title">
      <div className="contacto-inner">
        <div className="contact-top">
          <div className="contact-heading-group">
            <span className="contacto-kicker">
              {lang === "es" ? "Comencemos a trabajar" : "Let's work together"}
            </span>
            <h2 id="contacto-title">{title ?? t.title}</h2>
          </div>
          <p className="contact-lede">{lede ?? t.lede}</p>
        </div>

        {/* Quick proposal type selectors from DEVOLUCIÓN §3 */}
        <div className="contacto-types-wrap">
          <span className="contacto-types-label">
            {lang === "es"
              ? "¿Qué tipo de propuesta tenés en mente?"
              : "What kind of project do you have in mind?"}
          </span>
          <div className="contacto-pills">
            {proposalKeys.map((p) => (
              <Link
                key={p.key}
                href={`${href(lang, "contacto")}?tipo=${p.key}`}
                className="contacto-pill"
              >
                <span>{p.label}</span>
                <ArrowRightIcon />
              </Link>
            ))}
          </div>
        </div>

        {/* Direct Email Box & Main Action */}
        <div className="contacto-direct-box">
          <div className="contacto-email-wrap">
            <span className="contacto-email-label">
              {lang === "es" ? "Escribime directo a:" : "Or write directly to:"}
            </span>
            <a className="email" href={`mailto:${email}`}>
              <EmailText email={email} />
            </a>
          </div>

          <div className="contact-actions">
            <Link className="btn btn--primary" href={formHref}>
              {t.cta}
              <ArrowRightIcon />
            </Link>
            <CopyEmail email={email} label={t.copy} done={t.copied} />
          </div>
        </div>

        {/* Professional Trust Guarantee */}
        <div className="contacto-guarantee">
          <span className="contacto-guarantee-dot" aria-hidden="true" />
          <p>
            {lang === "es"
              ? "Respondo personalmente en menos de 24 horas hábiles. Cotizaciones a medida para canales, productoras, agencias y empresas."
              : "I personally reply within 24 business hours. Tailored proposals for broadcasters, production companies, and brands."}
          </p>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter({
  lang,
  settings,
  areas,
  flags,
}: {
  lang: Lang;
  settings: Settings | null;
  areas: Area[];
  flags: SiteFlags;
}) {
  const t = ui[lang];
  const site: { key: RouteKey; label: string }[] = [
    { key: "marcas", label: t.nav.marcas },
    { key: "portfolio", label: t.nav.portfolio },
    { key: "sobreMi", label: t.nav.sobreMi },
    ...(flags.offers ? [{ key: "cursos" as const, label: t.nav.cursos }] : []),
    ...(flags.posts ? [{ key: "noticias" as const, label: t.nav.noticias }] : []),
    { key: "contacto", label: t.nav.cta },
  ];
  const email = settings?.email || EMAIL_FALLBACK;
  return (
    <footer className="pie">
      <div className="pie-brand">
        <Link className="wordmark wordmark--pie" href={href(lang, "home")}>
          Rocío <em>de</em> Voces
        </Link>
        <p>{t.footer.role}</p>
        <a className="pie-mail" href={`mailto:${email}`}>
          <EmailText email={email} />
        </a>
      </div>
      <nav className="pie-cols" aria-label={BRAND}>
        <div>
          <h2>
            <Link href={href(lang, "voces")}>{t.nav.voces}</Link>
          </h2>
          <ul>
            {areas
              .filter((a) => a.key !== "marcas")
              .map((a) => (
                <li key={a.key}>
                  <Link href={href(lang, a.key as RouteKey)}>{tr(a.concept, lang)}</Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2>{BRAND}</h2>
          <ul>
            {site.map((s) => (
              <li key={s.key}>
                <Link href={href(lang, s.key)}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>@rociodevoces</h2>
          <ul>
            {(settings?.socials ?? []).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {socialName(s.platform)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="pie-base">
        <span>{t.footer.rights}</span>
      </div>
    </footer>
  );
}

/** Her areas as a ruled contents page: the word, one line, and the two languages she works in. */
export function AreaIndex({ lang, areas, exclude }: { lang: Lang; areas: Area[]; exclude?: string }) {
  const t = ui[lang];
  return (
    <ul className="index index--areas">
      {areas
        .filter((a) => a.key !== exclude)
        .map((a) => (
          <li key={a.key} className="row row--area">
            <Link className="row-link" href={href(lang, a.key as RouteKey)}>
              <span className="row-btn row-btn--link" aria-hidden="true">
                <ArrowIcon />
              </span>
              <span className="row-title">{tr(a.concept, lang)}</span>
              <span className="row-credits">{tr(a.summary, lang)}</span>
              <span className="row-len" aria-label={`${t.langTags.es}, ${t.langTags.en}`}>
                ES · EN
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}

/** A section's opening: headline left, lede right, on one baseline. */
export function SectionHead({ id, title, lede, action }: { id: string; title: string; lede?: string; action?: React.ReactNode }) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      {(lede || action) && (
        <div className="section-head-side">
          {lede && <p>{lede}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
