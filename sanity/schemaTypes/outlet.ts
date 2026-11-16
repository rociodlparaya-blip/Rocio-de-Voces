import { MicrophoneIcon } from "@sanity/icons/Microphone";
import { defineField, defineType } from "sanity";
import { AREAS } from "./options";

export const outlet = defineType({
  name: "outlet",
  title: "Medio, marca o evento",
  type: "document",
  icon: MicrophoneIcon,
  fields: [
    defineField({ name: "name", title: "Nombre", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "kind",
      title: "Qué es",
      description: "Un medio donde trabajaste, una marca con la que hiciste contenido o un evento que condujiste.",
      type: "string",
      options: {
        list: [
          { title: "Medio", value: "medio" },
          { title: "Marca o empresa", value: "marca" },
          { title: "Evento", value: "evento" },
        ],
        layout: "radio",
      },
      initialValue: "medio",
    }),
    defineField({
      name: "area",
      title: "En qué página se muestra",
      description: "Aparece en la franja «Trabajé con» de esa página. Si lo dejás vacío: los medios van en Periodismo, los eventos en Conducción y las marcas en Marcas.",
      type: "string",
      options: { list: [...AREAS] },
    }),
    defineField({ name: "role", title: "Qué hacías", type: "localeString", description: "Por ejemplo: Columnista de espectáculos" }),
    defineField({ name: "period", title: "Período", type: "string", description: "Por ejemplo: 2019 – 2022" }),
    defineField({
      name: "medium",
      title: "Tipo de medio",
      type: "string",
      hidden: ({ document }) => !!document?.kind && document.kind !== "medio",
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
  preview: { select: { title: "name", subtitle: "kind" } },
});
