import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { defineArrayMember, defineField, defineType } from "sanity";
import { requireEs } from "./locale";
import { AREAS, SOCIAL_PLATFORMS } from "./options";

// One document per area of "Mis voces" (plus Marcas). The four exist from the start; Rocío edits them, never creates new ones.
export const area = defineType({
  name: "area",
  title: "Área",
  type: "document",
  icon: BulbOutlineIcon,
  groups: [
    { name: "textos", title: "Textos", default: true },
    { name: "destacado", title: "Destacado" },
    { name: "marcas", title: "Métricas", hidden: ({ document }) => document?.key !== "marcas" },
  ],
  fields: [
    defineField({
      name: "key",
      title: "Área",
      type: "string",
      readOnly: true,
      options: { list: [...AREAS] },
      group: "textos",
    }),
    defineField({ name: "title", title: "Título de la página", type: "localeString", group: "textos", validation: requireEs }),
    defineField({
      name: "concept",
      title: "Palabra corta",
      description: "La que aparece en la portada y el menú: Periodismo, Locución, Conducción, Contenido.",
      type: "localeString",
      group: "textos",
      validation: requireEs,
    }),
    defineField({ name: "summary", title: "Resumen en una línea", type: "localeString", group: "textos", validation: requireEs }),
    defineField({ name: "intro", title: "Introducción", type: "localeText", group: "textos", validation: requireEs }),
    defineField({ name: "audience", title: "Para quién", type: "localeString", group: "textos" }),
    defineField({
      name: "services",
      title: "Qué ofrezco",
      type: "array",
      group: "textos",
      of: [defineArrayMember({ type: "localeString" })],
    }),
    defineField({
      name: "languages",
      title: "Idiomas",
      description: "Cómo se trabaja en español y en inglés en esta área.",
      type: "localeString",
      group: "textos",
    }),
    defineField({
      name: "equipment",
      title: "Equipo técnico",
      description: "Micrófono, interfaz, cabina: lo que uses para grabar.",
      type: "localeText",
      group: "textos",
      hidden: ({ document }) => document?.key !== "locucion",
    }),
    defineField({ name: "image", title: "Foto principal", type: "image", group: "textos", options: { hotspot: true } }),
    defineField({ name: "imageAlt", title: "Descripción de la foto", type: "localeString", group: "textos" }),
    defineField({ name: "imageCaption", title: "Epígrafe de la foto", type: "localeString", group: "textos" }),
    defineField({
      name: "highlight",
      title: "Destacado",
      description: "Un bloque grande arriba de los trabajos, por ejemplo el Mundial 2026.",
      type: "object",
      group: "destacado",
      fields: [
        defineField({ name: "title", title: "Título", type: "localeString" }),
        defineField({ name: "body", title: "Texto", type: "localeText" }),
        defineField({
          name: "work",
          title: "Trabajo destacado",
          description: "Opcional. Si elegís un trabajo (por ejemplo un video), se muestra y se reproduce acá en lugar de la imagen.",
          type: "reference",
          to: [{ type: "work" }],
        }),
        defineField({ name: "image", title: "Imagen", type: "image", options: { hotspot: true } }),
        defineField({ name: "imageAlt", title: "Descripción de la imagen", type: "localeString" }),
        defineField({
          name: "video",
          title: "Video que se reproduce solo",
          description:
            "Opcional. Pegá el link de un video de YouTube: se reproduce solo, sin sonido y en bucle sobre la imagen, con un botón para activar el audio.",
          type: "url",
          validation: (r) => r.uri({ scheme: ["https"] }),
        }),
        defineField({ name: "url", title: "Enlace", type: "url" }),
        defineField({ name: "linkLabel", title: "Texto del enlace", type: "localeString" }),
      ],
    }),
    defineField({
      name: "showInstagram",
      title: "Mostrar mis estadísticas de Instagram",
      description:
        "Seguidores, alcance, vistas y audiencia, que cargás una vez por mes en Estadísticas de Instagram. Si las apagás (o todavía no las cargaste), se muestran las métricas que cargues abajo.",
      type: "boolean",
      initialValue: true,
      group: "marcas",
      hidden: ({ document }) => document?.key !== "marcas",
    }),
    defineField({
      name: "metrics",
      title: "Métricas de redes (a mano)",
      description: "Se muestran solo si las estadísticas de Instagram están apagadas o todavía no llegaron. Copiá los números de tu media kit.",
      type: "array",
      group: "marcas",
      hidden: ({ document }) => document?.key !== "marcas",
      of: [
        defineArrayMember({
          type: "object",
          name: "metric",
          fields: [
            defineField({ name: "platform", title: "Red", type: "string", options: { list: [...SOCIAL_PLATFORMS] }, validation: (r) => r.required() }),
            defineField({ name: "value", title: "Número", type: "string", description: "Tal cual lo querés mostrar: 12,4 mil, 1,2 M…", validation: (r) => r.required() }),
            defineField({ name: "label", title: "Qué mide", type: "localeString", description: "Seguidores, visualizaciones, alcance…" }),
            defineField({ name: "period", title: "Período", type: "localeString", description: "Por ejemplo: últimos 30 días" }),
          ],
          preview: { select: { title: "value", subtitle: "platform" } },
        }),
      ],
    }),
    defineField({
      name: "pieces",
      title: "Trabajos en Inicio",
      description: "Hasta tres trabajos (mejor fotos o videos verticales) que acompañan la sección de marcas en la página de inicio. No se repiten en “Mirá mi trabajo”.",
      type: "array",
      group: "marcas",
      hidden: ({ document }) => document?.key !== "marcas",
      of: [defineArrayMember({ type: "reference", to: [{ type: "work" }] })],
      validation: (r) => r.max(3).unique(),
    }),
    defineField({
      name: "mediaKitUrl",
      title: "Enlace al media kit",
      type: "url",
      group: "marcas",
      hidden: ({ document }) => document?.key !== "marcas",
    }),
  ],
  preview: {
    select: { title: "title.es", subtitle: "summary.es" },
  },
});
