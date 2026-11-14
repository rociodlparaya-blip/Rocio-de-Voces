import Link from "next/link";
import type { Offer } from "@/sanity/lib/types";
import { offerFacts, offerHref } from "./offers";
import { SanityImg } from "./sanity-image";
import { ArrowIcon, ArrowRightIcon } from "./icons";
import { paragraphs, tr } from "../content/text";
import { ui } from "../content/ui";
import { href, type Lang } from "../i18n";

/**
 * Educational, coaching, and training tracks from client document DEVOLUCIÓN §8:
 * - Cursos: capacitaciones y cursos propios
 * - Asesorías personalizadas / Coaching 1 a 1
 * - Curso en Hotmart: formación online grabada a tu ritmo
 * - Conversaciones en inglés: propuestas de práctica oral y conversación
 */
type FallbackCourse = {
  id: string;
  kind: "curso" | "asesoria" | "hotmart" | "ingles";
  badge: { es: string; en: string };
  title: { es: string; en: string };
  format: { es: string; en: string };
  duration: { es: string; en: string };
  description: { es: string; en: string };
  cta: { es: string; en: string };
  targetParam: string;
};

const FALLBACK_COURSES: FallbackCourse[] = [
  {
    id: "oratoria-comunicacion",
    kind: "curso",
    badge: { es: "Curso propio", en: "Specialized Course" },
    title: {
      es: "Oratoria, Locución y Comunicación Efectiva",
      en: "Public Speaking, Voice-Over & Effective Communication",
    },
    format: { es: "Online en vivo o presencial", en: "Live online or in person" },
    duration: { es: "4 encuentros de 2 horas (grupos reducidos)", en: "4 two-hour sessions (small groups)" },
    description: {
      es: "Técnicas de modulación de la voz, respiración, estructura del discurso y herramientas prácticas para perder el miedo frente a cámara o auditorio.",
      en: "Voice modulation techniques, breath control, speech structuring, and practical tools to overcome stage fright on camera or before an audience.",
    },
    cta: { es: "Quiero inscribirme", en: "Register now" },
    targetParam: "Curso+Oratoria+y+Comunicacion",
  },
  {
    id: "coaching-comunicacion",
    kind: "asesoria",
    badge: { es: "Coaching 1 a 1", en: "1-on-1 Coaching" },
    title: {
      es: "Asesorías Personalizadas de Comunicación",
      en: "Personalized Communication & Media Coaching",
    },
    format: { es: "Encuentros individuales por Zoom o presencial", en: "Individual sessions via Zoom or in person" },
    duration: { es: "Sesiones de 60 minutos con diagnóstico a medida", en: "60-minute tailored diagnostic sessions" },
    description: {
      es: "Acompañamiento individual para profesionales, voceros, directivos y creadores que necesitan ganar seguridad, claridad y presencia en sus mensajes.",
      en: "Individual mentoring for professionals, spokespersons, executives, and content creators aiming to gain confidence, clarity, and impact.",
    },
    cta: { es: "Agendar asesoría", en: "Book a session" },
    targetParam: "Asesoria+Personalizada",
  },
  {
    id: "curso-hotmart",
    kind: "hotmart",
    badge: { es: "Curso en Hotmart", en: "Hotmart Online Course" },
    title: {
      es: "El Arte de Comunicar: De la Voz a la Pantalla",
      en: "The Art of Communicating: From Voice to Screen",
    },
    format: { es: "100% online · A tu propio ritmo", en: "100% online · Self-paced" },
    duration: { es: "Acceso ilimitado con material descargable", en: "Unlimited access with downloadable resources" },
    description: {
      es: "Programa digital completo para dominar las técnicas de locución comercial, conducción de contenidos y storytelling audiovisual desde cualquier lugar.",
      en: "Comprehensive digital program to master commercial voice-over, content hosting, and audiovisual storytelling from anywhere.",
    },
    cta: { es: "Acceder al curso", en: "Access course" },
    targetParam: "Curso+Hotmart",
  },
  {
    id: "conversaciones-ingles",
    kind: "ingles",
    badge: { es: "Práctica oral", en: "Oral Practice" },
    title: {
      es: "Conversaciones en Inglés para Profesionales",
      en: "English Conversation Sessions for Professionals",
    },
    format: { es: "Individual o duplas · Nivel intermedio a avanzado", en: "Individual or pairs · Intermediate to advanced" },
    duration: { es: "Sesiones semanales de 50 minutos", en: "Weekly 50-minute conversation sessions" },
    description: {
      es: "Espacio dinámico para soltar la lengua, ganar fluidez y naturalidad en inglés con foco en el mundo laboral, los medios y las relaciones internacionales.",
      en: "A dynamic space to gain fluency, confidence, and natural conversational cadence in English, focused on media, work, and global dialogue.",
    },
    cta: { es: "Sumarme a las charlas", en: "Join sessions" },
    targetParam: "Conversaciones+en+Ingles",
  },
];

export function CursosHome({
  lang,
  offers = [],
}: {
  lang: Lang;
  offers?: Offer[];
}) {
  const t = ui[lang].offers;
  const published = offers.filter((o) => o.title?.es);

  return (
    <section className="block cursos-home" aria-labelledby="cursos-home-title">
      <div className="cursos-home-inner">
        {/* Header */}
        <header className="cursos-head">
          <div className="cursos-head-copy">
            <span className="cursos-badge">
              {lang === "es" ? "Formación y Capacitación" : "Training & Coaching"}
            </span>
            <h2 id="cursos-home-title">{t.title}</h2>
            <p className="cursos-lede">
              {lang === "es"
                ? "Capacitaciones prácticas, coaching individual y programas para potenciar tu forma de comunicar, hablar en público y expresarte con soltura."
                : "Practical workshops, individual coaching, and programs to elevate how you communicate, speak in public, and express yourself with confidence."}
            </p>
          </div>
          <div className="cursos-head-action">
            <Link className="btn btn--wide" href={href(lang, "cursos")}>
              {lang === "es" ? "Ver todos los programas" : "Explore all programs"}
              <ArrowRightIcon />
            </Link>
          </div>
        </header>

        {/* Dynamic Published Offers or DEVOLUCIÓN §8 Tracks */}
        <div className="cursos-grid">
          {published.length > 0
            ? published.map((o) => {
                const title = tr(o.title, lang);
                const page = offerHref(lang, o);
                const facts = offerFacts(o, lang);
                const buttonLabel = tr(o.buttonLabel, lang) || t.fallbackButton;
                const [desc] = paragraphs(o.description, lang);
                const kindLabel = o.kind ? t.kinds[o.kind] : "";

                return (
                  <article key={o._id} className="curso-card" data-kind={o.kind}>
                    <div className="curso-card-top">
                      {kindLabel && <span className="curso-kind-pill">{kindLabel}</span>}
                      {facts && <span className="curso-facts-pill">{facts}</span>}
                    </div>

                    <h3 className="curso-title">
                      {page ? <Link href={page}>{title}</Link> : title}
                    </h3>

                    {desc && <p className="curso-desc">{desc}</p>}

                    {tr(o.price, lang) && (
                      <p className="curso-price tnum">
                        <span className="curso-price-label">
                          {lang === "es" ? "Inversión:" : "Price:"}
                        </span>{" "}
                        <strong>{tr(o.price, lang)}</strong>
                      </p>
                    )}

                    <div className="curso-footer">
                      {o.url ? (
                        <a
                          className="btn btn--primary btn--small"
                          href={o.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {buttonLabel}
                          <ArrowIcon />
                        </a>
                      ) : page ? (
                        <Link className="btn btn--primary btn--small" href={page}>
                          {t.see}
                          <ArrowRightIcon />
                        </Link>
                      ) : (
                        <Link
                          className="btn btn--primary btn--small"
                          href={`${href(lang, "contacto")}?tipo=otros&sobre=${encodeURIComponent(title)}`}
                        >
                          {buttonLabel}
                          <ArrowRightIcon />
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })
            : FALLBACK_COURSES.map((c) => (
                <article key={c.id} className="curso-card" data-kind={c.kind}>
                  <div className="curso-card-top">
                    <span className="curso-kind-pill">{c.badge[lang]}</span>
                    <span className="curso-facts-pill">{c.format[lang]}</span>
                  </div>

                  <h3 className="curso-title">{c.title[lang]}</h3>

                  <div className="curso-meta-facts">
                    <span className="curso-duration-tag">
                      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm.5 4v3.8l2.6 1.5-.7 1.3-3.4-2V4h1.5z" />
                      </svg>
                      {c.duration[lang]}
                    </span>
                  </div>

                  <p className="curso-desc">{c.description[lang]}</p>

                  <div className="curso-footer">
                    <Link
                      className="btn btn--primary btn--small"
                      href={`${href(lang, "contacto")}?tipo=otros&sobre=${c.targetParam}`}
                    >
                      {c.cta[lang]}
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}

