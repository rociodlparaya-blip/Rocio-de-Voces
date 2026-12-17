import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Her Instagram numbers, typed by Rocío once a month from Instagram (Panel profesional → Estadísticas)
 * and shown in "¿Sos una marca?" and on /marcas. Shares are typed as percentages (0 to 100); the
 * query turns them into fractions. Turning the panel off is a switch in Mis voces → Marcas → Métricas.
 */
const MONTH = 35 * 86_400_000;

const percent = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "number",
    validation: (r) => r.min(0).max(100),
  });

const share = (
  name: string,
  title: string,
  keyTitle: string,
  options: { title: string; value: string }[],
  description: string,
) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "share",
        fields: [
          defineField({
            name: "key",
            title: keyTitle,
            type: "string",
            options: { list: options },
            validation: (r) => r.required(),
          }),
          { ...percent("share", "Porcentaje (%)"), validation: (r) => r.required().min(0).max(100) },
        ],
        preview: {
          select: { key: "key", share: "share" },
          prepare: ({ key, share }) => ({
            title: options.find((o) => o.value === key)?.title ?? key,
            subtitle: `${share ?? "—"}%`,
          }),
        },
      }),
    ],
  });

const COUNTRIES = [
  ["AR", "Argentina"],
  ["UY", "Uruguay"],
  ["CL", "Chile"],
  ["PY", "Paraguay"],
  ["BO", "Bolivia"],
  ["PE", "Perú"],
  ["BR", "Brasil"],
  ["CO", "Colombia"],
  ["VE", "Venezuela"],
  ["EC", "Ecuador"],
  ["MX", "México"],
  ["US", "Estados Unidos"],
  ["ES", "España"],
  ["IT", "Italia"],
  ["FR", "Francia"],
  ["DE", "Alemania"],
  ["GB", "Reino Unido"],
  ["CA", "Canadá"],
].map(([value, title]) => ({ value, title }));

const AGES = ["13-17", "18-24", "25-34", "35-44", "45-54", "55-64", "65+"].map((a) => ({ value: a, title: a }));

export const instagramStats = defineType({
  name: "instagramStats",
  title: "Estadísticas de Instagram",
  type: "document",
  description:
    "Actualizalas una vez por mes con los números de Instagram: Panel profesional → Estadísticas, últimos 30 días. Lo que dejes vacío no se muestra.",
  fields: [
    defineField({
      name: "username",
      title: "Cuenta",
      description: "Sin la @.",
      type: "string",
      initialValue: "rociodevoces",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "followers",
      title: "Seguidores",
      description: "Los de tu perfil.",
      type: "number",
      validation: (r) => [
        r.required().min(0),
        // A month-old document gets a reminder in the panel; editing anything clears it.
        r
          .custom((_, { document }) =>
            document?._updatedAt && Date.now() - Date.parse(document._updatedAt) > MONTH
              ? "Pasó más de un mes desde la última actualización: cargá los números nuevos."
              : true,
          )
          .warning(),
      ],
    }),
    defineField({ name: "posts", title: "Publicaciones", description: "Las de tu perfil.", type: "number" }),
    defineField({
      name: "periodDays",
      title: "Días que cubren",
      description: "El período que elegiste en Estadísticas.",
      type: "number",
      initialValue: 30,
      options: { list: [7, 14, 30, 90] },
      validation: (r) => r.required(),
    }),
    defineField({ name: "reach", title: "Cuentas alcanzadas", type: "number" }),
    defineField({ name: "views", title: "Visualizaciones", type: "number" }),
    defineField({ name: "accountsEngaged", title: "Cuentas que interactuaron", type: "number" }),
    defineField({
      name: "reelViews",
      title: "Vistas promedio por reel",
      description: "Como figura en tu media kit de Beacons.",
      type: "number",
    }),
    defineField({
      name: "engagement",
      title: "Tasa de interacción (%)",
      description: "Como figura en tu media kit de Beacons. Ejemplo: 2,7.",
      type: "number",
    }),
    share(
      "countries",
      "Países",
      "País",
      COUNTRIES,
      "Estadísticas → Seguidores → Principales ubicaciones → Países. Se muestran los cuatro primeros.",
    ),
    share("ages", "Edades", "Edad", AGES, "Estadísticas → Seguidores → Rango de edad → Todos."),
    defineField({
      name: "gender",
      title: "Género",
      description: "Estadísticas → Seguidores → Género.",
      type: "object",
      options: { columns: 2 },
      fields: [percent("female", "Mujeres (%)"), percent("male", "Hombres (%)")],
    }),
  ],
  preview: {
    select: { username: "username", followers: "followers", updatedAt: "_updatedAt" },
    prepare: ({ username, followers, updatedAt }) => ({
      title: username ? `@${username}` : "Estadísticas de Instagram",
      subtitle: followers
        ? `${followers} seguidores · ${new Date(updatedAt).toLocaleDateString("es-AR")}`
        : "Todavía sin cargar",
    }),
  },
});
