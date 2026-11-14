// Adds her quote and the "Mi recorrido" timeline to Sobre mí, only where those fields are still empty.
// Every date comes from her CV (SOBRE MI POPURRI.pdf) and the DEVOLUCIÓN brief; nothing is invented.
// Usage: node --env-file=.env.local scripts/patch-about-recorrido.mjs
import { randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-02-19",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const l = (es, en) => ({ _type: "localeString", es, en });
const key = () => randomUUID().slice(0, 12);

export const quote = {
  _type: "localeText",
  es: "De la radio y la tele me llevé la voz y la técnica; de las redes, la libertad de crear.",
  en: "From radio and TV I took the voice and the technique; from social media, the freedom to create.",
};

export const milestones = [
  ["2014 – 2016", false, "formacion", l("Técnica Superior en Periodismo", "Higher Technical Degree in Journalism"), l("Colegio Universitario de Periodismo, Córdoba", "Colegio Universitario de Periodismo, Córdoba")],
  ["2016 – 2018", false, "formacion", l("Locutora Nacional matriculada", "Licensed National Announcer"), l("ISER, Buenos Aires · Matrícula 13916", "ISER, Buenos Aires · Licence 13916")],
  ["2019 – 2023", false, "formacion", l("Licenciatura en Comunicación Social", "BA in Social Communication"), l("Universidad Católica de Santiago del Estero", "Universidad Católica de Santiago del Estero")],
  ["2026", false, "cobertura", l("Mundial 2026 en Estados Unidos", "2026 World Cup in the United States"), l("Móviles, entrevistas y contenidos desde allá", "Live reports, interviews and content from the ground")],
  ["", true, "formacion", l("Posgrado en Relaciones Internacionales y Política Exterior", "Postgraduate studies in International Relations and Foreign Policy"), l("Universidad Nacional de Quilmes", "Universidad Nacional de Quilmes")],
  ["", false, "formacion", l("Profesorado de inglés", "English teacher training"), l("American Institute, Río Ceballos", "American Institute, Río Ceballos")],
].map(([year, ongoing, kind, title, detail]) => ({
  _key: key(),
  _type: "milestone",
  ...(year ? { year } : {}),
  ongoing,
  kind,
  title,
  detail,
}));

if (import.meta.url === `file://${process.argv[1]}`) {
  const about = await client.fetch(`*[_id == "about"][0]{_id, "hasQuote": defined(quote.es), "count": count(milestones)}`);
  if (!about) throw new Error("No encontré el documento about.");
  const patch = client.patch("about");
  if (!about.hasQuote) patch.set({ quote });
  if (!about.count) patch.set({ milestones });
  if (about.hasQuote && about.count) {
    console.log("Sobre mí ya tiene frase y recorrido; no lo toco.");
  } else {
    await patch.commit();
    console.log(`Listo: ${about.hasQuote ? "" : "frase, "}${about.count ? "" : `${milestones.length} hitos`} en Sobre mí.`);
  }
}
