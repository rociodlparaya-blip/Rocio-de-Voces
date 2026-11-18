// Conducción: "de eventos y conferencias" en lugar de "de eventos y entrevistas".
// Usage: node --env-file=.env.local scripts/patch-conduccion-titulo.mjs
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-02-19",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

await client
  .patch("area-conduccion")
  .set({ "title.es": "Conducción de eventos y conferencias", "title.en": "Event hosting and conferences" })
  .commit();
console.log("Listo: título de Conducción actualizado.");
