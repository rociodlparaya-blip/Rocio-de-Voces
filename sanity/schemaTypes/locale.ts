import { defineField, defineType, type Rule } from "sanity";

// Every visible text is written twice, side by side: Spanish first (required), English beside it.
// When the English box is empty the site shows the Spanish text, so nothing ever appears blank.

const languages = [
  { id: "es", title: "Español" },
  { id: "en", title: "English" },
] as const;

export const localeString = defineType({
  name: "localeString",
  title: "Texto corto (ES / EN)",
  type: "object",
  options: { columns: 2 },
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "string",
    }),
  ),
  // How one shows up inside a list (what a course teaches, what it includes).
  preview: { select: { title: "es", subtitle: "en" } },
});

export const localeText = defineType({
  name: "localeText",
  title: "Texto (ES / EN)",
  type: "object",
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "text",
      rows: 5,
      description: lang.id === "es" ? "Dejá una línea en blanco para separar párrafos." : undefined,
    }),
  ),
});

export const localeBlock = defineType({
  name: "localeBlock",
  title: "Texto largo (ES / EN)",
  type: "object",
  fields: languages.map((lang) =>
    defineField({
      name: lang.id,
      title: lang.title,
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Párrafo", value: "normal" },
            { title: "Subtítulo", value: "h2" },
            { title: "Cita", value: "blockquote" },
          ],
          lists: [{ title: "Lista", value: "bullet" }],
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
                fields: [{ name: "href", type: "url", title: "Dirección", validation: (r) => r.uri({ scheme: ["http", "https", "mailto"] }) }],
              },
            ],
          },
        },
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Descripción de la imagen" }],
        },
      ],
    }),
  ),
});

/** The Spanish half is required; English is optional and falls back to Spanish. */
export const requireEs = (rule: Rule) =>
  rule.custom((value: { es?: unknown } | undefined) => (value?.es ? true : "Falta el texto en español."));
