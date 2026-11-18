import Image from "next/image";
import Link from "next/link";
import type { Offer } from "@/sanity/lib/types";
import { Deslizador } from "./deslizador";
import { offerFacts, offerHref } from "./offers";
import { SanityImg } from "./sanity-image";
import { ArrowIcon, ArrowRightIcon } from "./icons";
import { Titulo } from "./titulo";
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

/** The illustration of each kind, until the course has its own image in the panel. */
const PORTADAS: Record<string, string> = {
  curso: "/media/cursos/oratoria.webp",
  asesoria: "/media/cursos/asesorias.webp",
  hotmart: "/media/cursos/hotmart.webp",
  ingles: "/media/cursos/ingles.webp",
  merch: "/media/rocio-presentes-stream.jpg",
};

type Tarjeta = {
  id: string;
  kind: string;
  badge: string;
  title: string;
  page: string | null;
  facts: string[];
  desc: string;
  price: string;
  image: Offer["image"];
  imageAlt: string;
  cta: { label: string; href: string; external: boolean };
};

/**
 * Courses, coaching and products as a row of cards that slides sideways. Each has a cover: its own image when
 * she has uploaded one, or one of her own photos, with the kind on a
 * pasted label and its number. Under it the name in the serif, the facts, what it is and the way in.
 */
export function CursosHome({
  lang,
  offers = [],
}: {
  lang: Lang;
  offers?: Offer[];
}) {
  const t = ui[lang].offers;
  const published = offers.filter((o) => o.title?.es);
  const contacto = href(lang, "contacto");

  const tarjetas: Tarjeta[] =
    published.length > 0
      ? published.map((o) => {
          const title = tr(o.title, lang);
          const page = offerHref(lang, o);
          const label = tr(o.buttonLabel, lang) || t.fallbackButton;
          return {
            id: o._id,
            kind: o.kind,
            badge: o.kind ? t.kinds[o.kind] : "",
            title,
            page,
            facts: [offerFacts(o, lang)].filter(Boolean),
            desc: paragraphs(o.description, lang)[0] ?? "",
            price: tr(o.price, lang),
            image: o.image,
            imageAlt: tr(o.imageAlt, lang) || title,
            cta: o.url
              ? { label, href: o.url, external: true }
              : page
                ? { label: t.see, href: page, external: false }
                : { label, href: `${contacto}?tipo=otros&sobre=${encodeURIComponent(title)}`, external: false },
          };
        })
      : FALLBACK_COURSES.map((c) => ({
          id: c.id,
          kind: c.kind,
          badge: c.badge[lang],
          title: c.title[lang],
          page: null,
          facts: [c.format[lang], c.duration[lang]],
          desc: c.description[lang],
          price: "",
          image: null,
          imageAlt: "",
          cta: { label: c.cta[lang], href: `${contacto}?tipo=otros&sobre=${c.targetParam}`, external: false },
        }));

  return (
    <section className="block cursos-home" aria-labelledby="cursos-home-title">
      <div className="cursos-home-inner">
        <header className="cursos-head">
          <h2 id="cursos-home-title" className="titulo">
            <Titulo text={t.title} />
          </h2>
          <div className="cursos-head-side">
            <p className="cursos-lede">
              {lang === "es"
                ? "Capacitaciones prácticas, coaching individual y programas para potenciar tu forma de comunicar, hablar en público y expresarte con soltura."
                : "Practical workshops, individual coaching, and programs to elevate how you communicate, speak in public, and express yourself with confidence."}
            </p>
            <Link className="pill" href={href(lang, "cursos")}>
              {lang === "es" ? "Ver todos los programas" : "Explore all programs"}
            </Link>
          </div>
        </header>

        <ul className="cursos-dos" id="cursos-carril">
          {tarjetas.map((c, n) => {
            const foto = PORTADAS[c.kind] ?? PORTADAS.curso;
            return (
              <li key={c.id} className="curso-t">
                <div className="curso-t-portada">
                  {c.image ? (
                    <SanityImg image={c.image} alt={c.imageAlt} sizes="(max-width: 760px) 92vw, 46vw" fill contain />
                  ) : (
                    <Image src={foto} alt="" sizes="(max-width: 760px) 92vw, 46vw" fill />
                  )}
                  <span className="curso-t-num tnum" aria-hidden="true">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  {c.badge && <span className="curso-t-etiqueta">{c.badge}</span>}
                </div>

                <div className="curso-t-cuerpo">
                  <h3 className="curso-t-titulo">{c.page ? <Link href={c.page}>{c.title}</Link> : c.title}</h3>
                  {c.facts.length > 0 && (
                    <ul className="curso-t-datos">
                      {c.facts.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {c.desc && <p className="curso-t-desc">{c.desc}</p>}
                  <div className="curso-t-pie">
                    {c.cta.external ? (
                      <a className="pill pill--primary" href={c.cta.href} target="_blank" rel="noreferrer">
                        {c.cta.label}
                        <ArrowIcon />
                      </a>
                    ) : (
                      <Link className="pill pill--primary" href={c.cta.href}>
                        {c.cta.label}
                        <ArrowRightIcon />
                      </Link>
                    )}
                    {c.price && <p className="curso-t-precio tnum">{c.price}</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {/* The cards slide sideways on every screen: dots on one side, the arrows and the count on the other. */}
        <div className="cursos-control">
          <Deslizador
            carril="#cursos-carril"
            label={t.title}
            nombres={tarjetas.map((c) => c.title)}
            flechas={{ prev: ui[lang].home.prev, next: ui[lang].home.next }}
          />
        </div>
      </div>
    </section>
  );
}
