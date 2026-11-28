import { EnvelopeIcon } from "@sanity/icons/Envelope";
import { defineField, defineType } from "sanity";

/**
 * Someone who signed up for her newsletter from the news pages. The site writes these; in the
 * panel they are only read, or deleted when someone asks to leave the list. Their ids start with
 * "newsletter.", which keeps the addresses out of the public dataset: only the panel and the
 * site server, with a token, can read them.
 */
export const suscriptor = defineType({
  name: "suscriptor",
  title: "Suscripción al newsletter",
  type: "document",
  icon: EnvelopeIcon,
  readOnly: true,
  fields: [
    defineField({ name: "email", title: "Mail", type: "string" }),
    defineField({
      name: "lang",
      title: "Idioma de la web",
      type: "string",
      options: { list: [{ title: "Español", value: "es" }, { title: "Inglés", value: "en" }] },
    }),
    defineField({ name: "subscribedAt", title: "Se suscribió el", type: "datetime" }),
    defineField({
      name: "source",
      title: "Desde",
      type: "string",
      options: { list: [{ title: "Portada", value: "home" }, { title: "Portal de noticias", value: "noticias" }, { title: "Una nota", value: "nota" }] },
    }),
  ],
  orderings: [{ title: "Más recientes", name: "recientes", by: [{ field: "subscribedAt", direction: "desc" }] }],
  preview: {
    select: { title: "email", date: "subscribedAt", lang: "lang" },
    prepare: ({ title, date, lang }) => ({
      title,
      subtitle: [date ? new Date(date).toLocaleDateString("es-AR") : "", lang === "en" ? "Inglés" : "Español"].filter(Boolean).join(" · "),
    }),
  },
});
