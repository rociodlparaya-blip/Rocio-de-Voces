import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";
import { requireEs } from "./locale";
import { SOCIAL_PLATFORMS } from "./options";

export const settings = defineType({
  name: "settings",
  title: "Portada y datos del sitio",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "portada", title: "Portada", default: true },
    { name: "presentacion", title: "Presentación" },
    { name: "contacto", title: "Contacto y redes" },
    { name: "seo", title: "Buscadores" },
  ],
  fields: [
    defineField({
      name: "tagline",
      title: "Frase de portada",
      type: "localeString",
      group: "portada",
      validation: requireEs,
    }),
    defineField({
      name: "heroImage",
      title: "Foto de portada",
      description: "Ocupa toda la primera pantalla. Usá “Editar” y marcá tu cara para que nunca quede recortada.",
      type: "image",
      group: "portada",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({ name: "heroImageAlt", title: "Descripción de la foto de portada", type: "localeString", group: "portada" }),
    defineField({
      name: "heroVideo",
      title: "Video de portada (opcional)",
      description: "Un clip corto sin sonido, en MP4, de menos de 8 MB. Se reproduce en bucle detrás del nombre; la foto queda como respaldo.",
      type: "file",
      group: "portada",
      options: { accept: "video/mp4" },
    }),
    defineField({
      name: "presentation",
      title: "Presentación en primera persona",
      type: "localeText",
      group: "presentacion",
      validation: requireEs,
    }),
    defineField({
      name: "presentationImage",
      title: "Foto de la presentación",
      type: "image",
      group: "presentacion",
      options: { hotspot: true },
    }),
    defineField({ name: "presentationImageAlt", title: "Descripción de esa foto", type: "localeString", group: "presentacion" }),
    defineField({
      name: "email",
      title: "Email de contacto",
      type: "string",
      group: "contacto",
      validation: (r) => r.required().email(),
    }),
    defineField({
      name: "socials",
      title: "Redes",
      type: "array",
      group: "contacto",
      of: [
        defineArrayMember({
          type: "object",
          name: "social",
          fields: [
            defineField({ name: "platform", title: "Red", type: "string", options: { list: [...SOCIAL_PLATFORMS] }, validation: (r) => r.required() }),
            defineField({ name: "handle", title: "Usuario", type: "string", description: "Como se muestra, por ejemplo @rociodevoces" }),
            defineField({ name: "url", title: "Enlace", type: "url", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "platform", subtitle: "handle" } },
        }),
      ],
    }),
    defineField({
      name: "seoDescription",
      title: "Descripción para Google y redes",
      type: "localeText",
      group: "seo",
    }),
  ],
  preview: { prepare: () => ({ title: "Portada y datos del sitio" }) },
});
