// Gives each course its illustration (cut from public/ref-cursos.jpeg into public/media/cursos/).
// Usage: node --env-file=.env.local scripts/cursos-ilustraciones.mjs
import { createReadStream } from "node:fs";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-02-19",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const cursos = [
  {
    id: "offer-oratoria",
    file: "oratoria",
    es: "Ilustración: una persona habla desde un atril frente al público",
    en: "Illustration: a person speaking at a lectern before an audience",
  },
  {
    id: "offer-asesorias",
    file: "asesorias",
    es: "Ilustración: una sesión uno a uno frente a una laptop",
    en: "Illustration: a one-to-one session in front of a laptop",
  },
  {
    id: "offer-hotmart",
    file: "hotmart",
    es: "Ilustración: micrófono, auriculares y un botón de reproducir",
    en: "Illustration: a microphone, headphones and a play button",
  },
  {
    id: "offer-ingles",
    file: "ingles",
    es: "Ilustración: bandera británica, un libro y un globo que dice Hello!",
    en: "Illustration: a British flag, a book and a speech balloon saying Hello!",
  },
];

for (const c of cursos) {
  const asset = await client.assets.upload("image", createReadStream(`public/media/cursos/${c.file}.webp`), {
    filename: `curso-${c.file}.webp`,
  });
  await client
    .patch(c.id)
    .set({
      image: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
      imageAlt: { _type: "localeString", es: c.es, en: c.en },
    })
    .commit();
  console.log(`${c.id}: ${asset._id}`);
}
