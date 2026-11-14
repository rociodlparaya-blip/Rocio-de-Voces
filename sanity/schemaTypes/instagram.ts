import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Her Instagram numbers, written once a day by the site itself (/api/instagram) and shown in
 * "¿Sos una marca?" and on /marcas. Rocío only reads them here; turning them off is a switch in
 * Mis voces → Marcas → Métricas.
 */
const share = (name: string, title: string, keyTitle: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "share",
        fields: [
          defineField({ name: "key", title: keyTitle, type: "string" }),
          defineField({
            name: "share",
            title: "Parte (0 a 1)",
            type: "number",
          }),
        ],
        preview: {
          select: { title: "key", share: "share" },
          prepare: ({ title, share }) => ({
            title,
            subtitle: `${Math.round((share ?? 0) * 1000) / 10}%`,
          }),
        },
      }),
    ],
  });

export const instagramStats = defineType({
  name: "instagramStats",
  title: "Estadísticas de Instagram",
  type: "document",
  readOnly: true,
  fields: [
    defineField({
      name: "syncedAt",
      title: "Actualizadas",
      type: "datetime",
      description: "Se actualizan solas una vez por día desde Instagram.",
    }),
    defineField({ name: "username", title: "Cuenta", type: "string" }),
    defineField({ name: "followers", title: "Seguidores", type: "number" }),
    defineField({ name: "posts", title: "Publicaciones", type: "number" }),
    defineField({
      name: "periodDays",
      title: "Días que cubren",
      type: "number",
    }),
    defineField({ name: "reach", title: "Cuentas alcanzadas", type: "number" }),
    defineField({ name: "views", title: "Visualizaciones", type: "number" }),
    defineField({
      name: "accountsEngaged",
      title: "Cuentas que interactuaron",
      type: "number",
    }),
    defineField({
      name: "interactions",
      title: "Interacciones",
      type: "number",
    }),
    defineField({
      name: "reelViews",
      title: "Vistas promedio por reel",
      type: "number",
    }),
    defineField({
      name: "engagement",
      title: "Interacción por publicación (%)",
      type: "number",
    }),
    share("countries", "Países", "País (código)"),
    share("cities", "Ciudades", "Ciudad"),
    share("ages", "Edades", "Edad"),
    defineField({
      name: "gender",
      title: "Género",
      type: "object",
      fields: [
        defineField({
          name: "female",
          title: "Mujeres (0 a 1)",
          type: "number",
        }),
        defineField({ name: "male", title: "Hombres (0 a 1)", type: "number" }),
      ],
    }),
  ],
  preview: {
    select: {
      username: "username",
      followers: "followers",
      syncedAt: "syncedAt",
    },
    prepare: ({ username, followers, syncedAt }) => ({
      title: username ? `@${username}` : "Estadísticas de Instagram",
      subtitle: syncedAt
        ? `${followers ?? "—"} seguidores · ${new Date(syncedAt).toLocaleDateString("es-AR")}`
        : "Todavía sin sincronizar",
    }),
  },
});
