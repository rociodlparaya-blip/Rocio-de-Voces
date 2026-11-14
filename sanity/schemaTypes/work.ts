import { PlayIcon } from "@sanity/icons/Play";
import { defineField, defineType } from "sanity";
import { requireEs } from "./locale";
import { AREAS, FORMATS, VOICE_CATEGORIES, WORK_LANGUAGES } from "./options";

type WorkDoc = { format?: string; area?: string };

export const work = defineType({
  name: "work",
  title: "Trabajo",
  type: "document",
  icon: PlayIcon,
  fields: [
    defineField({ name: "title", title: "Título", type: "localeString", validation: requireEs }),
    defineField({
      name: "area",
      title: "Área",
      type: "string",
      options: { list: [...AREAS], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "format",
      title: "Qué es",
      type: "string",
      options: { list: [...FORMATS], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "voiceCategory",
      title: "Categoría de voz",
      type: "string",
      options: { list: [...VOICE_CATEGORIES], layout: "radio" },
      hidden: ({ document }) => (document as WorkDoc | undefined)?.format !== "audio",
    }),
    defineField({
      name: "youtubeUrl",
      title: "Enlace de YouTube",
      type: "url",
      hidden: ({ document }) => (document as WorkDoc | undefined)?.format !== "youtube",
      validation: (r) =>
        r.custom((value, ctx) => {
          if ((ctx.document as WorkDoc | undefined)?.format !== "youtube") return true;
          if (!value) return "Pegá el enlace del video.";
          return /youtu\.?be/.test(String(value)) ? true : "Tiene que ser un enlace de YouTube.";
        }),
    }),
    defineField({
      name: "videoFile",
      title: "Archivo de video (MP4)",
      description: "Para videos cortos. Si es largo, subilo a YouTube y usá “Video de YouTube”.",
      type: "file",
      options: { accept: "video/mp4" },
      hidden: ({ document }) => (document as WorkDoc | undefined)?.format !== "video",
    }),
    defineField({
      name: "audioFile",
      title: "Archivo de audio (MP3)",
      type: "file",
      options: { accept: "audio/*" },
      hidden: ({ document }) => (document as WorkDoc | undefined)?.format !== "audio",
    }),
    defineField({
      name: "url",
      title: "Enlace",
      type: "url",
      hidden: ({ document }) => (document as WorkDoc | undefined)?.format !== "link",
    }),
    defineField({
      name: "image",
      title: "Foto o portada",
      description: "Para videos es la imagen que se ve antes de darle play. Para YouTube, si la dejás vacía se usa la miniatura del video.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "imageAlt", title: "Descripción de la imagen", type: "localeString" }),
    defineField({
      name: "credits",
      title: "Dónde y para quién",
      description: "Una línea: medio, evento, marca, lugar.",
      type: "localeString",
    }),
    defineField({ name: "description", title: "Texto breve (opcional)", type: "localeText" }),
    defineField({
      name: "languages",
      title: "Idioma",
      type: "array",
      of: [{ type: "string" }],
      options: { list: [...WORK_LANGUAGES], layout: "grid" },
    }),
    defineField({ name: "date", title: "Fecha", type: "date", options: { dateFormat: "DD/MM/YYYY" } }),
    defineField({
      name: "featured",
      title: "Mostrar en la portada",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Orden",
      description: "Los números más bajos van primero. Sin número, se ordena por fecha.",
      type: "number",
    }),
  ],
  orderings: [
    { title: "Orden manual", name: "order", by: [{ field: "order", direction: "asc" }, { field: "date", direction: "desc" }] },
    { title: "Más recientes", name: "date", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title.es", area: "area", format: "format", media: "image", credits: "credits.es" },
    prepare({ title, area, format, media, credits }) {
      const a = AREAS.find((x) => x.value === area)?.title ?? "";
      const f = FORMATS.find((x) => x.value === format)?.title ?? "";
      return { title, subtitle: [a, f, credits].filter(Boolean).join(" · "), media };
    },
  },
});
