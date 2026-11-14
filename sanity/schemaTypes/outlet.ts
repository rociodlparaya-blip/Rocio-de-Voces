import { MicrophoneIcon } from "@sanity/icons/Microphone";
import { defineField, defineType } from "sanity";

export const outlet = defineType({
  name: "outlet",
  title: "Medio",
  type: "document",
  icon: MicrophoneIcon,
  fields: [
    defineField({ name: "name", title: "Medio", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Qué hacías", type: "localeString", description: "Por ejemplo: Columnista de espectáculos" }),
    defineField({ name: "period", title: "Período", type: "string", description: "Por ejemplo: 2019 – 2022" }),
    defineField({
      name: "medium",
      title: "Tipo de medio",
      type: "string",
      options: {
        list: [
          { title: "Televisión", value: "tv" },
          { title: "Radio", value: "radio" },
          { title: "Digital", value: "digital" },
          { title: "Streaming", value: "streaming" },
          { title: "Gráfica", value: "grafica" },
        ],
      },
    }),
    defineField({ name: "order", title: "Orden", type: "number", description: "Los números más bajos van primero." }),
  ],
  orderings: [{ title: "Orden manual", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "period" } },
});
