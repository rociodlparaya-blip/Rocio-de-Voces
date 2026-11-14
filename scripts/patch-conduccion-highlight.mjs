// Adds the English highlight to the Conducción area, featuring her English reel.
// Usage: node --env-file=.env.local scripts/patch-conduccion-highlight.mjs
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-02-19",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const reel = await client.fetch(`*[_id == "work-reel-english"][0]{_id}`);
if (!reel) throw new Error("No encontré el trabajo work-reel-english.");

const area = await client.fetch(`*[_id == "area-conduccion"][0]{_id, "has": defined(highlight.title.es)}`);
if (!area) throw new Error("No encontré el área area-conduccion.");
if (area.has) {
  console.log("El destacado de Conducción ya tiene contenido; no lo toco.");
} else {
  await client
    .patch("area-conduccion")
    .set({
      highlight: {
        title: { _type: "localeString", es: "Conducción en inglés", en: "Hosting in English" },
        body: {
          _type: "localeText",
          es: "Presento, conduzco y entrevisto en inglés y en español. En este reel presento clima y viajes por Argentina en inglés, con subtítulos en los dos idiomas.",
          en: "I present, host and interview in English and Spanish. In this reel I present weather and travel across Argentina in English, captioned in both languages.",
        },
        work: { _type: "reference", _ref: reel._id },
      },
    })
    .commit();
  console.log("Listo: destacado de Conducción con el reel en inglés.");
}
