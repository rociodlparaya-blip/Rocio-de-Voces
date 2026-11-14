import { BlockquoteIcon } from "@sanity/icons/Blockquote";
import { ComposeIcon } from "@sanity/icons/Compose";
import { ImageIcon } from "@sanity/icons/Image";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { TagIcon } from "@sanity/icons/Tag";
import { defineArrayMember, defineField, defineType } from "sanity";
import { requireEs } from "./locale";

// Noticias: everything she publishes herself (news, articles, reflections, content about her work),
// filed in sections she creates. Written in Spanish; the English version of each one is optional.
// The section appears in the site's menu the day the first one is published.

const EMBED_HOSTS = /(?:youtube\.com|youtu\.be|instagram\.com)\//i;

/** What can go inside the text of a story: paragraphs, subheads, lists, photos, galleries, videos, quotes. */
const storyContent = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Párrafo", value: "normal" },
      { title: "Subtítulo", value: "h2" },
      { title: "Subtítulo chico", value: "h3" },
      { title: "Cita", value: "blockquote" },
    ],
    lists: [
      { title: "Lista", value: "bullet" },
      { title: "Lista numerada", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Negrita", value: "strong" },
        { title: "Cursiva", value: "em" },
      ],
      annotations: [
        {
          name: "link",
          type: "object",
          title: "Enlace",
          fields: [
            {
              name: "href",
              type: "url",
              title: "Dirección",
              validation: (r) => r.uri({ scheme: ["http", "https", "mailto"] }),
            },
          ],
        },
      ],
    },
  }),
  defineArrayMember({
    name: "storyImage",
    title: "Foto",
    type: "image",
    icon: ImageIcon,
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Descripción de la foto",
        description: "Qué se ve, para quien no puede verla. No se muestra en pantalla.",
        type: "string",
        validation: (r) => r.warning().required(),
      }),
      defineField({ name: "caption", title: "Epígrafe", type: "string" }),
      defineField({ name: "credit", title: "Crédito (foto de…)", type: "string" }),
    ],
  }),
  defineArrayMember({
    name: "gallery",
    title: "Galería de fotos",
    type: "object",
    icon: ImagesIcon,
    fields: [
      defineField({
        name: "images",
        title: "Fotos",
        type: "array",
        validation: (r) => r.min(2).error("Una galería lleva al menos dos fotos."),
        of: [
          defineArrayMember({
            type: "image",
            options: { hotspot: true },
            fields: [
              defineField({ name: "alt", title: "Descripción de la foto", type: "string" }),
              defineField({ name: "caption", title: "Epígrafe", type: "string" }),
            ],
          }),
        ],
      }),
      defineField({ name: "caption", title: "Epígrafe de la galería", type: "string" }),
      defineField({ name: "credit", title: "Crédito (fotos de…)", type: "string" }),
    ],
    preview: {
      select: { images: "images", caption: "caption", media: "images.0" },
      prepare: ({ images, caption, media }) => ({
        title: caption || "Galería",
        subtitle: `${(images ?? []).length} fotos`,
        media,
      }),
    },
  }),
  defineArrayMember({
    name: "embed",
    title: "Video de YouTube o publicación de Instagram",
    type: "object",
    icon: PlayIcon,
    fields: [
      defineField({
        name: "url",
        title: "Enlace",
        description: "Pegá el enlace del video de YouTube (o Short) o de la publicación de Instagram.",
        type: "url",
        validation: (r) =>
          r.required().custom((v?: string) => (!v || EMBED_HOSTS.test(v) ? true : "Tiene que ser un enlace de YouTube o de Instagram.")),
      }),
      defineField({ name: "caption", title: "Epígrafe", type: "string" }),
    ],
    preview: {
      select: { title: "caption", subtitle: "url" },
      prepare: ({ title, subtitle }) => ({ title: title || "Video o publicación", subtitle }),
    },
  }),
  defineArrayMember({
    name: "pullQuote",
    title: "Cita destacada",
    type: "object",
    icon: BlockquoteIcon,
    fields: [
      defineField({ name: "text", title: "Frase", type: "text", rows: 3, validation: (r) => r.required() }),
      defineField({ name: "author", title: "Quién lo dijo", type: "string" }),
    ],
    preview: { select: { title: "text", subtitle: "author" } },
  }),
];

/** Long text with photos, galleries, videos and quotes, in Spanish and (optionally) English. */
export const richBody = (name: string, title: string, enNote: string) =>
  defineType({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "es", title: "Español", type: "array", of: storyContent }),
      defineField({ name: "en", title: "English", description: enNote, type: "array", of: storyContent }),
    ],
  });

export const storyBody = richBody(
  "storyBody",
  "Texto de la noticia (ES / EN)",
  "Opcional. Si lo dejás vacío, en la versión en inglés del sitio la noticia aparece en español.",
);

export const newsSection = defineType({
  name: "newsSection",
  title: "Sección de noticias",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({ name: "title", title: "Nombre", description: "Por ejemplo: Noticias, Artículos, Reflexiones.", type: "localeString", validation: requireEs }),
    defineField({
      name: "slug",
      title: "Dirección",
      description: "Se arma sola desde el nombre: tocá “Generate”.",
      type: "slug",
      options: { source: "title.es", maxLength: 48 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", title: "Descripción corta", type: "localeText" }),
    defineField({ name: "order", title: "Orden", description: "Las de número más bajo van primero.", type: "number" }),
  ],
  orderings: [{ title: "Orden", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title.es", subtitle: "title.en" } },
});

export const post = defineType({
  name: "post",
  title: "Noticia",
  type: "document",
  icon: ComposeIcon,
  fieldsets: [{ name: "cover", title: "Foto principal", options: { collapsible: false } }],
  fields: [
    defineField({ name: "title", title: "Título", type: "localeString", validation: requireEs }),
    defineField({
      name: "slug",
      title: "Dirección",
      description: "Se arma sola desde el título: tocá “Generate”.",
      type: "slug",
      options: { source: "title.es", maxLength: 90 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "section",
      title: "Sección",
      type: "reference",
      to: [{ type: "newsSection" }],
      options: { disableNew: false },
      validation: (r) => r.required().error("Elegí la sección de la noticia."),
    }),
    defineField({
      name: "publishedAt",
      title: "Fecha y hora",
      type: "datetime",
      options: { dateFormat: "DD/MM/YYYY", timeFormat: "HH:mm" },
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "featured",
      title: "Destacar en la portada de noticias",
      description: "La destacada más reciente abre la portada. Si no hay ninguna, abre la última publicada.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "excerpt",
      title: "Bajada",
      description: "Una o dos oraciones que resumen la noticia. Se ve bajo el título y al compartirla.",
      type: "localeText",
      validation: requireEs,
    }),
    defineField({ name: "cover", title: "Foto", type: "image", options: { hotspot: true }, fieldset: "cover" }),
    defineField({ name: "coverAlt", title: "Descripción de la foto", type: "localeString", fieldset: "cover" }),
    defineField({ name: "coverCaption", title: "Epígrafe", type: "localeString", fieldset: "cover" }),
    defineField({ name: "coverCredit", title: "Crédito (foto de…)", type: "string", fieldset: "cover" }),
    defineField({ name: "body", title: "Texto", type: "storyBody" }),
  ],
  orderings: [{ title: "Más recientes", name: "publishedAt", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title.es", section: "section.title.es", date: "publishedAt", media: "cover", featured: "featured" },
    prepare: ({ title, section, date, media, featured }) => ({
      title,
      subtitle: [featured ? "Destacada" : "", section, date ? new Date(date).toLocaleDateString("es-AR") : ""]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
