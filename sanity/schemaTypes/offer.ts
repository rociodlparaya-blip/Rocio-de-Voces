import { BasketIcon } from "@sanity/icons/Basket";
import { defineArrayMember, defineField, defineType } from "sanity";
import { requireEs } from "./locale";
import { richBody } from "./news";
import { OFFER_KINDS, OFFER_MODALITIES } from "./options";

// Courses, coaching, the Hotmart course, English conversations and merch. Each one has its own page
// (/cursos/nombre) with the details she fills in, and a button to its own link or to her mail.

/** The long text on a course's page: same tools as a news story. */
export const offerBody = richBody(
  "offerBody",
  "Texto del curso (ES / EN)",
  "Opcional. Si lo dejás vacío, en la versión en inglés del sitio este texto aparece en español.",
);

export const offer = defineType({
  name: "offer",
  title: "Curso o producto",
  type: "document",
  icon: BasketIcon,
  groups: [
    { name: "basics", title: "Lo básico", default: true },
    { name: "page", title: "Página del curso" },
  ],
  fields: [
    defineField({
      name: "kind",
      title: "Tipo",
      type: "string",
      group: "basics",
      options: { list: [...OFFER_KINDS], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "title", title: "Nombre", type: "localeString", group: "basics", validation: requireEs }),
    defineField({
      name: "slug",
      title: "Dirección de la página",
      description: "Tocá «Generate» para armarla con el nombre. Queda así: rociodevoces…/cursos/nombre-del-curso",
      type: "slug",
      group: "basics",
      options: { source: "title.es", maxLength: 80 },
      validation: (r) => r.required().error("Tocá «Generate» para crear la dirección de la página."),
    }),
    defineField({
      name: "description",
      title: "Resumen",
      description: "Dos o tres líneas. Aparece en la lista de cursos y arriba de su página.",
      type: "localeText",
      group: "basics",
      validation: requireEs,
    }),
    defineField({ name: "image", title: "Imagen", type: "image", group: "basics", options: { hotspot: true } }),
    defineField({ name: "imageAlt", title: "Descripción de la imagen", type: "localeString", group: "basics" }),
    defineField({
      name: "price",
      title: "Precio (opcional)",
      type: "localeString",
      group: "basics",
      description: "Tal cual lo querés mostrar. Si lo dejás vacío no aparece.",
    }),
    defineField({
      name: "url",
      title: "Enlace de compra o inscripción",
      type: "url",
      group: "basics",
      description: "Hotmart, tienda, formulario… Si no hay enlace, el botón arma un mail con el nombre del curso.",
    }),
    defineField({
      name: "buttonLabel",
      title: "Texto del botón",
      type: "localeString",
      group: "basics",
      description: "Por ejemplo: Inscribirme, Comprar, Quiero una clase",
    }),
    defineField({ name: "order", title: "Orden", type: "number", group: "basics", description: "El 1 va primero." }),

    // The page. Everything here is optional: what she leaves empty doesn't appear.
    defineField({
      name: "modality",
      title: "Modalidad",
      type: "string",
      group: "page",
      options: { list: [...OFFER_MODALITIES], layout: "radio", direction: "horizontal" },
    }),
    defineField({
      name: "duration",
      title: "Duración",
      description: "Por ejemplo: 4 encuentros de 2 horas",
      type: "localeString",
      group: "page",
    }),
    defineField({
      name: "schedule",
      title: "Fechas y horarios",
      description: "Por ejemplo: Desde el 3 de marzo, martes a las 19 h (Argentina)",
      type: "localeString",
      group: "page",
    }),
    defineField({ name: "place", title: "Lugar", description: "Por ejemplo: Córdoba capital, o Zoom", type: "localeString", group: "page" }),
    defineField({ name: "audience", title: "¿Para quién es?", type: "localeText", group: "page" }),
    defineField({
      name: "outcomes",
      title: "Qué vas a aprender",
      description: "Una idea por renglón.",
      type: "array",
      group: "page",
      of: [defineArrayMember({ type: "localeString" })],
    }),
    defineField({
      name: "program",
      title: "Programa",
      description: "Las clases, encuentros o módulos, en orden.",
      type: "array",
      group: "page",
      of: [
        defineArrayMember({
          name: "programItem",
          title: "Clase o módulo",
          type: "object",
          fields: [
            defineField({ name: "title", title: "Título", type: "localeString", validation: requireEs }),
            defineField({ name: "detail", title: "Detalle (opcional)", type: "localeText" }),
          ],
          preview: { select: { title: "title.es", subtitle: "detail.es" } },
        }),
      ],
    }),
    defineField({
      name: "includes",
      title: "Incluye",
      description: "Por ejemplo: certificado, material descargable, grabaciones de las clases.",
      type: "array",
      group: "page",
      of: [defineArrayMember({ type: "localeString" })],
    }),
    defineField({
      name: "body",
      title: "Más sobre el curso",
      description: "Texto libre, con fotos, videos de YouTube o publicaciones de Instagram si querés.",
      type: "offerBody",
      group: "page",
    }),
  ],
  orderings: [{ title: "Orden manual", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title.es", kind: "kind", media: "image" },
    prepare: ({ title, kind, media }) => ({ title, subtitle: OFFER_KINDS.find((k) => k.value === kind)?.title, media }),
  },
});
