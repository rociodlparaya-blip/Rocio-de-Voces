import Image from "next/image";
import Link from "next/link";
import type { Area, Settings, SiteFlags, Social } from "@/sanity/lib/types";
import { EMAIL_FALLBACK } from "../content/data";
import { tr } from "../content/text";
import { BRAND, ui } from "../content/ui";
import { href, type Lang, type RouteKey } from "../i18n";
import { CopyEmail } from "./copy-email";
import { ArrowIcon, ArrowRightIcon, SocialIcon } from "./icons";
import { Titulo } from "./titulo";
import { Picto } from "./voces-home";

/** The pictogram of each kind of proposal in the contact band. */
const TIPO_ICONO: Record<string, Parameters<typeof Picto>[0]["name"]> = {
  periodismo: "camara",
  locucion: "mic",
  conduccion: "escenario",
  marcas: "marca",
  otros: "chispa",
};

const SOCIAL_NAMES: Record<string, string> = {
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  youtube: "YouTube",
  facebook: "Facebook",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  soundcloud: "SoundCloud",
  mediakit: "Media kit",
  otra: "Web",
};

export const socialName = (platform: string) => SOCIAL_NAMES[platform] ?? platform;

/** Her WhatsApp from the panel, with a first line already written for whoever opens the chat. */
export function whatsappOf(settings: Settings | null, lang: Lang) {
  const wa = settings?.socials?.find((s) => s.platform === "whatsapp");
  if (!wa) return null;
  const text = lang === "es" ? "Hola Rocío, te escribo desde tu web." : "Hi Rocío, I found you through your website.";
  const url = new URL(wa.url);
  if (url.hostname === "wa.me" && !url.searchParams.has("text")) url.searchParams.set("text", text);
  return { url: url.toString(), handle: wa.handle ?? "" };
}

/** The RA of her Instagram picture, round as it shows there, so people who come from it know where they are. */
export function Isotipo({ className = "isotipo", sizes = "48px" }: { className?: string; sizes?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <Image src="/media/isotipo-ra.png" alt="" width={426} height={436} sizes={sizes} />
    </span>
  );
}

/** Her networks as round buttons with their glyph; the name is for screen readers and the tooltip. */
export function RedesIconos({ socials, className = "redes-iconos" }: { socials: Social[]; className?: string }) {
  return (
    <ul className={className}>
      {socials.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noreferrer" aria-label={socialName(s.platform)} title={socialName(s.platform)}>
            <SocialIcon platform={s.platform} />
          </a>
        </li>
      ))}
    </ul>
  );
}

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
            <SocialIcon platform={s.platform} className="social-glifo" />
            <strong>{socialName(s.platform)}</strong>
            <span>{s.handle}</span>
            <ArrowIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The closing band: the invitation at poster size, her address, and the kinds of proposal as a ruled list. */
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
  const wa = whatsappOf(settings, lang);
  const redes = (settings?.socials ?? []).filter((s) => !["whatsapp", "mediakit", "otra"].includes(s.platform));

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
          <h2 id="contacto-title" className="titulo">
            <Titulo text={title ?? t.title} />
          </h2>
          <p className="contact-lede">{lede ?? t.lede}</p>
        </div>

        <div className="contacto-cuerpo">
          {/* Her address at headline size, then the two ways to use it. */}
          <div className="contacto-mail">
            <span className="contacto-etiqueta">
              {lang === "es" ? "Escribime directo a" : "Write to me at"}
            </span>
            <a className="email" href={`mailto:${email}`}>
              <EmailText email={email} />
            </a>
            <div className="contact-actions">
              <Link className="pill pill--primary" href={formHref}>
                {t.cta}
                <ArrowRightIcon />
              </Link>
              <CopyEmail email={email} label={t.copy} done={t.copied} />
              {wa && (
                <a className="pill contacto-wa" href={wa.url} target="_blank" rel="noreferrer">
                  <SocialIcon platform="whatsapp" />
                  WhatsApp
                </a>
              )}
            </div>
            <p className="contacto-nota">
              {lang === "es"
                ? "Respondo personalmente en menos de 24 horas hábiles. Cotizaciones a medida para canales, productoras, agencias y empresas."
                : "I personally reply within 24 business hours. Tailored proposals for broadcasters, production companies, and brands."}
            </p>
            {redes.length > 0 && (
              <div className="contacto-redes">
                <Isotipo className="isotipo contacto-redes-isotipo" />
                <span className="contacto-etiqueta">{lang === "es" ? "Seguime en" : "Follow me on"}</span>
                <RedesIconos socials={redes} />
              </div>
            )}
          </div>

          {/* What the proposal is about: each line opens the form already on that subject. */}
          <nav
            className="contacto-tipos"
            aria-label={lang === "es" ? "Tipo de propuesta" : "Kind of project"}
          >
            <p className="contacto-etiqueta">
              {lang === "es" ? "¿Qué tenés en mente?" : "What do you have in mind?"}
            </p>
            <ol>
              {proposalKeys.map((p) => (
                <li key={p.key}>
                  <Link href={`${href(lang, "contacto")}?tipo=${p.key}`}>
                    <span className="voz-oficio-icono">
                      <Picto name={TIPO_ICONO[p.key] ?? "chispa"} />
                    </span>
                    {p.label}
                    <ArrowRightIcon />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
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
  const wa = whatsappOf(settings, lang);
  return (
    <footer className="pie">
      <div className="pie-brand">
        <Link className="pie-logo" href={href(lang, "home")} aria-label={`${BRAND}, ${t.nav.home}`}>
          <Image src="/media/Logo.png" alt="" width={788} height={327} sizes="220px" />
        </Link>
        <p>{t.footer.role}</p>
        <a className="pie-mail" href={`mailto:${email}`}>
          <EmailText email={email} />
        </a>
        {wa && (
          <a className="pie-wa" href={wa.url} target="_blank" rel="noreferrer">
            <SocialIcon platform="whatsapp" />
            {wa.handle || "WhatsApp"}
          </a>
        )}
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
          <h2 className="pie-ig">
            <Isotipo className="isotipo pie-isotipo" />
            @rociodevoces
          </h2>
          <ul>
            {(settings?.socials ?? []).filter((s) => s.platform !== "whatsapp").map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  <SocialIcon platform={s.platform} className="social-glifo" />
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
