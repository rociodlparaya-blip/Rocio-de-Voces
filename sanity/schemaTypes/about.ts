import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
import { requireEs } from "./locale";

export const about = defineType({
  name: "about",
  title: "Sobre mí",
  type: "document",
  icon: UserIcon,
  fields: [
    // The section now lives on the landing under "Sobre mí", after her presentation; the old greeting isn't shown.
    defineField({ name: "heading", title: "Saludo", type: "localeString", hidden: true }),
    defineField({ name: "body", title: "Texto", type: "localeText", validation: requireEs }),
    defineField({ name: "portrait", title: "Foto", type: "image", options: { hotspot: true } }),
    defineField({ name: "portraitAlt", title: "Descripción de la foto", type: "localeString" }),
    defineField({
      name: "quote",
      title: "Frase destacada",
      type: "localeText",
      description: "Una frase tuya que aparece en cursiva debajo del texto. Por ejemplo: De la radio y la tele me llevé la voz y la técnica…",
    }),
    defineField({
      name: "milestones",
      title: "Mi recorrido (línea temporal)",
      description:
        "Cada hito en el orden en que pasó; arrastralos para reordenar. Los que no tienen año ni están en curso aparecen debajo de la línea, como «También». Mientras haya hitos, la lista de Formación no se muestra.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "milestone",
          fields: [
            defineField({ name: "year", title: "Año o período", type: "string", description: "Por ejemplo: 2016 – 2018 o 2026." }),
            defineField({
              name: "ongoing",
              title: "Lo estoy haciendo ahora",
              type: "boolean",
              description: "Lo marca como en curso. Sin año, aparece como «Hoy».",
              initialValue: false,
            }),
            defineField({
              name: "kind",
              title: "Tipo",
              type: "string",
              options: {
                list: [
                  { title: "Formación", value: "formacion" },
                  { title: "Trabajo", value: "trabajo" },
                  { title: "Cobertura", value: "cobertura" },
                ],
                layout: "radio",
                direction: "horizontal",
              },
            }),
            defineField({ name: "title", title: "Qué", type: "localeString", validation: requireEs }),
            defineField({ name: "detail", title: "Dónde / detalle", type: "localeString" }),
          ],
          preview: {
            select: { title: "title.es", year: "year", ongoing: "ongoing", detail: "detail.es" },
            prepare: ({ title, year, ongoing, detail }) => ({
              title,
              subtitle: [year || (ongoing ? "Hoy" : "Sin año"), detail].filter(Boolean).join(" · "),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: "formation",
      title: "Formación (lista)",
      description: "Se muestra solo si «Mi recorrido» está vacío.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "formationItem",
          fields: [
            defineField({ name: "title", title: "Título", type: "localeString", validation: requireEs }),
            defineField({ name: "detail", title: "Dónde / cuándo", type: "localeString" }),
          ],
          preview: { select: { title: "title.es", subtitle: "detail.es" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Sobre mí" }) },
});
