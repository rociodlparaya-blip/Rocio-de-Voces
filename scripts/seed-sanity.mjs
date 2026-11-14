// One-time import of Rocío's existing material into Sanity.
// Usage: node --env-file=.env.local scripts/seed-sanity.mjs <media-dir>
// Safe to run again: assets dedupe by content and documents are only created when missing,
// so nothing Rocío has edited in the panel is ever overwritten.

import { createClient } from "@sanity/client";
import { milestones as aboutMilestones, quote as aboutQuote } from "./patch-about-recorrido.mjs";
import { createReadStream, existsSync } from "node:fs";
import { basename, join } from "node:path";

const dir = process.argv[2];
if (!dir) throw new Error("Pasá la carpeta con los archivos: node --env-file=.env.local scripts/seed-sanity.mjs <carpeta>");

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2025-02-19",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const l = (es, en) => ({ _type: "localeString", es, en });
const t = (es, en) => ({ _type: "localeText", es, en });
const key = (() => {
  let i = 0;
  return () => `k${(i++).toString(36)}${Math.random().toString(36).slice(2, 7)}`;
})();

const uploaded = new Map();
async function asset(kind, file) {
  if (uploaded.has(file)) return uploaded.get(file);
  const path = join(dir, file);
  if (!existsSync(path)) throw new Error(`Falta ${path}`);
  const doc = await client.assets.upload(kind, createReadStream(path), { filename: basename(file) });
  console.log(`  subido ${file}`);
  uploaded.set(file, doc._id);
  return doc._id;
}
const image = async (file, hotspot) => ({
  _type: "image",
  asset: { _type: "reference", _ref: await asset("image", file) },
  ...(hotspot ? { hotspot: { _type: "sanity.imageHotspot", width: 0.4, height: 0.4, ...hotspot }, crop: { _type: "sanity.imageCrop", top: 0, bottom: 0, left: 0, right: 0 } } : {}),
});
const file = async (name) => ({ _type: "file", asset: { _type: "reference", _ref: await asset("file", name) } });

const YOUTUBE = "https://www.youtube.com/@rociodevoces/videos";

async function main() {
  console.log("Subiendo archivos…");
  const stage = await image("rocio-escenario.jpg", { x: 0.56, y: 0.31 });
  const studio = await image("rocio-estudio-tv.jpg", { x: 0.45, y: 0.4 });
  const studio2 = await image("rocio-estudio-tv-2.jpg", { x: 0.3, y: 0.45 });
  const presentes = await image("rocio-presentes-stream.jpg", { x: 0.55, y: 0.35 });
  const mundial = await image("mundial-origin-hotel.jpg");
  const forecast = await image("rocio-pronostico.jpg", { x: 0.3, y: 0.4 });
  const portrait = await image("rocio-retrato.png");
  const tvPoster = await image("demo-tv-host-poster.jpg");
  const reelPoster = await image("reel-english-poster.jpg", { x: 0.5, y: 0.3 });

  const docs = [];

  docs.push({
    _id: "settings",
    _type: "settings",
    tagline: l("Muchas formas de comunicar. Una misma pasión.", "Many ways to communicate. One passion."),
    heroImage: stage,
    heroImageAlt: l(
      "Rocío Araya conduciendo en vivo, riendo, con micrófono de vincha",
      "Rocío Araya hosting live, laughing, with a headset microphone",
    ),
    presentation: t(
      "Soy Rocío Araya. Rocío de Voces es el universo donde conviven mis diferentes formas de comunicar, desde el periodismo y la locución hasta las entrevistas, la conducción y la creación de contenido.\n\nMi trabajo une la comunicación, las historias reales y la conexión con las personas, porque comunicar no solo es decir algo: es encontrar la manera de llegar a quien está del otro lado.\n\nBienvenidos a mi mundo, bienvenidos a Rocío de Voces.",
      "I'm Rocío Araya. Rocío de Voces is the universe where all my ways of communicating live together, from journalism and voice-over to interviews, hosting and content creation.\n\nMy work brings together communication, real stories and connecting with people, because communicating isn't just saying something: it's finding the way to reach whoever is on the other side.\n\nWelcome to my world, welcome to Rocío de Voces.",
    ),
    presentationImage: studio,
    presentationImageAlt: l(
      "Rocío presentando en un estudio de televisión, vista desde detrás de la cámara",
      "Rocío presenting in a television studio, seen from behind the camera",
    ),
    email: "rociodevoces.contenido@gmail.com",
    socials: [
      { _key: key(), _type: "social", platform: "instagram", handle: "@rociodevoces", url: "https://www.instagram.com/rociodevoces" },
      { _key: key(), _type: "social", platform: "youtube", handle: "@rociodevoces", url: YOUTUBE },
      { _key: key(), _type: "social", platform: "facebook", handle: "RociodeVoces", url: "https://www.facebook.com/RociodeVoces/" },
      { _key: key(), _type: "social", platform: "linkedin", handle: "in/rocioaraya", url: "https://www.linkedin.com/in/rocioaraya/" },
      { _key: key(), _type: "social", platform: "soundcloud", handle: "rocioaraya", url: "https://soundcloud.com/rocioaraya" },
      { _key: key(), _type: "social", platform: "mediakit", handle: "beacons.ai/roaraya", url: "https://beacons.ai/roaraya/mediakit" },
    ],
    seoDescription: t(
      "Rocío Araya, periodista, Locutora Nacional y conductora. Periodismo y coberturas, locución, conducción de eventos y contenido para marcas, en español y en inglés.",
      "Rocío Araya, journalist, licensed national announcer and host. Journalism and coverage, voice-over, event hosting and brand content, in Spanish and English.",
    ),
  });

  docs.push({
    _id: "about",
    _type: "about",
    heading: l("Hola, soy Rocío Araya.", "Hi, I'm Rocío Araya."),
    body: t(
      "Soy periodista, Licenciada en Comunicación Social, Locutora Nacional y conductora. Me apasiona contar historias, hacer preguntas, conectar con las personas y encontrar nuevas formas de comunicar.\n\nA lo largo de mi recorrido trabajé en televisión, radio, medios digitales y redes sociales. Esa experiencia me permitió desarrollar una mirada que combina el rigor periodístico, la espontaneidad de las entrevistas y la creatividad del contenido audiovisual.\n\nTambién me interesa explorar la comunicación entre culturas y en distintos idiomas, generando conversaciones que acercan personas e historias.\n\nHoy reúno esas experiencias en Rocío de Voces: un espacio donde la comunicación toma diferentes formas y donde cada proyecto es una oportunidad para contar algo que vale la pena escuchar.",
      "I'm a journalist with a degree in Social Communication, a licensed national announcer and a host. I love telling stories, asking questions, connecting with people and finding new ways to communicate.\n\nAlong the way I've worked in television, radio, digital media and social media. That experience shaped a way of working that combines journalistic rigour, the spontaneity of interviews and the creativity of audiovisual content.\n\nI'm also drawn to communication across cultures and languages, starting conversations that bring people and stories closer.\n\nToday I bring all of that together in Rocío de Voces: a space where communication takes many forms, and where every project is a chance to tell something worth hearing.",
    ),
    quote: aboutQuote,
    milestones: aboutMilestones,
    portrait,
    portraitAlt: l("Rocío Araya sonriendo, con una blusa floreada", "Rocío Araya smiling, in a floral blouse"),
    formation: [
      ["Licenciatura en Comunicación Social", "BA in Social Communication", "Universidad Católica de Santiago del Estero", "Universidad Católica de Santiago del Estero"],
      ["Locutora Nacional matriculada", "Licensed National Announcer", "ISER, Buenos Aires · Matrícula 13916", "ISER, Buenos Aires · Licence 13916"],
      ["Técnica Superior en Periodismo", "Higher Technical Degree in Journalism", "Colegio Universitario de Periodismo, Córdoba", "Colegio Universitario de Periodismo, Córdoba"],
      ["Posgrado en Relaciones Internacionales y Política Exterior", "Postgraduate studies in International Relations and Foreign Policy", "Universidad Nacional de Quilmes, en curso", "Universidad Nacional de Quilmes, in progress"],
      ["Profesorado de inglés", "English teacher training", "American Institute, Río Ceballos", "American Institute, Río Ceballos"],
      ["Experiencia en televisión, radio y medios digitales", "Experience in television, radio and digital media", "", ""],
      ["Experiencia en creación de contenido y coberturas periodísticas", "Experience in content creation and news coverage", "", ""],
    ].map(([es, en, des, den]) => ({
      _key: key(),
      _type: "formationItem",
      title: l(es, en),
      ...(des ? { detail: l(des, den) } : {}),
    })),
  });

  const services = (pairs) => pairs.map(([es, en]) => ({ _key: key(), ...l(es, en) }));

  docs.push({
    _id: "area-periodismo",
    _type: "area",
    key: "periodismo",
    title: l("Periodismo y coberturas internacionales", "Journalism and international coverage"),
    concept: l("Periodismo", "Journalism"),
    summary: l(
      "Televisión, radio y medios digitales. Coberturas en español y en inglés.",
      "Television, radio and digital media. Coverage in Spanish and English.",
    ),
    intro: t(
      "Trabajo en televisión, radio y medios digitales. Hago coberturas, móviles, entrevistas, notas y contenido periodístico para medios, productoras y organizaciones, acá y afuera.",
      "I work in television, radio and digital media. I deliver coverage, live reports, interviews, stories and journalistic content for media outlets, production companies and organisations, at home and abroad.",
    ),
    audience: l("Para medios, productoras y organizaciones", "For media outlets, production companies and organisations"),
    services: services([
      ["Coberturas periodísticas", "News coverage"],
      ["Móviles en vivo", "Live reports from the field"],
      ["Entrevistas", "Interviews"],
      ["Notas y contenido periodístico", "Stories and journalistic content"],
      ["Corresponsalías internacionales", "International correspondent work"],
    ]),
    languages: l("Coberturas, móviles y entrevistas en español y en inglés.", "Coverage, live reports and interviews in Spanish and English."),
    image: presentes,
    imageAlt: l("Rocío con el micrófono de Presentes Stream frente a un cartel de neón", "Rocío holding a Presentes Stream microphone in front of a neon sign"),
    imageCaption: l("Host de streaming y entrevistadora movilera, Presentes Stream.", "Streaming host and roving interviewer, Presentes Stream."),
    highlight: {
      title: l("Mundial 2026, desde Estados Unidos", "World Cup 2026, from the United States"),
      body: t("Móviles, entrevistas y contenidos desde Kansas City, publicados en mi canal de YouTube.", "Live reports, interviews and content from Kansas City, published on my YouTube channel."),
      image: mundial,
      imageAlt: l("Portada de video: visita al hotel de la Selección Argentina en Kansas City", "Video cover: visiting the Argentina team hotel in Kansas City"),
      url: YOUTUBE,
      linkLabel: l("Ver los videos del Mundial", "Watch the World Cup videos"),
    },
  });

  docs.push({
    _id: "area-locucion",
    _type: "area",
    key: "locucion",
    title: l("Locución y voces", "Voice-over and voices"),
    concept: l("Locución", "Voice-over"),
    summary: l("Locutora Nacional matriculada. Comercial, institucional y narración.", "Licensed national announcer. Commercial, corporate and narration."),
    intro: t(
      "Soy Locutora Nacional matriculada (ISER 13916). Grabo con micrófono y equipo propios, así que podés contratarme directamente para tu spot, tu pieza institucional o tu narración.",
      "I'm a licensed national announcer (ISER 13916). I record with my own microphone and equipment, so you can hire me directly for your ad, corporate piece or narration.",
    ),
    audience: l("Para marcas, agencias, productoras y medios", "For brands, agencies, production companies and media"),
    services: services([
      ["Spots para radio, TV y redes", "Ads for radio, TV and social"],
      ["Piezas institucionales", "Corporate and institutional pieces"],
      ["Narraciones", "Narration"],
      ["Contenido de marca", "Branded content"],
      ["Grabación con equipo propio", "Recorded on my own equipment"],
    ]),
    languages: l("Español neutro, rioplatense e inglés.", "Neutral Spanish, Rioplatense Spanish and English."),
  });

  docs.push({
    _id: "area-conduccion",
    _type: "area",
    key: "conduccion",
    title: l("Conducción de eventos y entrevistas", "Event hosting and interviews"),
    concept: l("Conducción", "Hosting"),
    summary: l("Conductora, entrevistadora y moderadora. En español y en inglés.", "Host, interviewer and moderator. In Spanish and English."),
    intro: t(
      "Conduzco eventos corporativos e institucionales, entrevisto y modero charlas y paneles. Llevo el guion, el ritmo y el escenario. El inglés no es un detalle en mi trabajo: es una de mis herramientas principales.",
      "I host corporate and institutional events, interview guests and moderate talks and panels. I carry the script, the pace and the stage. English isn't a footnote in my work: it's one of my main tools.",
    ),
    audience: l("Para empresas, instituciones, eventos y productoras", "For companies, institutions, events and production companies"),
    services: services([
      ["Conducción de eventos corporativos e institucionales", "Corporate and institutional event hosting"],
      ["Entrevistas", "Interviews"],
      ["Moderación de charlas y paneles", "Moderating talks and panels"],
      ["Conducción bilingüe, español e inglés", "Bilingual hosting, Spanish and English"],
      ["Guion y storytelling del evento", "Event script and storytelling"],
    ]),
    languages: l("Conducción y entrevistas en español y en inglés.", "Hosting and interviews in Spanish and English."),
    image: stage,
    imageAlt: l("Rocío conduciendo en vivo en la Copa América del Helado Artesanal", "Rocío hosting live at the Copa América del Helado Artesanal"),
    imageCaption: l("Conducción en vivo, Copa América del Helado Artesanal.", "Hosting live at the Copa América del Helado Artesanal."),
    highlight: {
      title: l("Conducción en inglés", "Hosting in English"),
      body: t(
        "Presento, conduzco y entrevisto en inglés y en español. En este reel presento clima y viajes por Argentina en inglés, con subtítulos en los dos idiomas.",
        "I present, host and interview in English and Spanish. In this reel I present weather and travel across Argentina in English, captioned in both languages.",
      ),
      work: { _type: "reference", _ref: "work-reel-english", _weak: true },
    },
  });

  docs.push({
    _id: "area-marcas",
    _type: "area",
    key: "marcas",
    title: l("Marcas y creación de contenido", "Brands and content creation"),
    concept: l("Contenido", "Content"),
    summary: l("Contenido para tu marca y talento a cámara para tus campañas.", "Content for your brand and on-camera talent for your campaigns."),
    intro: t(
      "Si tu marca busca una creadora de contenido o una cara para su campaña, pensemos juntos la idea. Creo contenido con un tono propio, fresco y bilingüe, para tus redes o para las mías.",
      "If your brand is looking for a content creator or a face for its campaign, let's shape the idea together. I create content with my own fresh, bilingual tone, for your channels or mine.",
    ),
    audience: l("Para marcas, agencias y emprendimientos", "For brands, agencies and businesses"),
    services: services([
      ["Contenido para las redes de tu marca", "Content for your brand's channels"],
      ["Participación a cámara en campañas", "On-camera talent for campaigns"],
      ["Reels, historias y posteos en mis redes", "Reels, stories and posts on my channels"],
      ["Acciones comerciales y colaboraciones", "Commercial activations and collaborations"],
      ["Ideas creativas y propuestas de comunicación", "Creative ideas and communication proposals"],
      ["Cotizaciones personalizadas", "Personalised quotes"],
    ]),
    languages: l("Contenido en español y en inglés.", "Content in Spanish and English."),
    mediaKitUrl: "https://beacons.ai/roaraya/mediakit",
  });

  console.log("Subiendo demos y videos…");
  const works = [
    {
      _id: "work-demo-neutro", area: "locucion", format: "audio", voiceCategory: "comercial", order: 1, featured: true,
      audioFile: await file("demo-neutro.mp3"),
      title: l("Español neutro", "Neutral Spanish"), credits: l("Demo comercial · Locución publicitaria", "Commercial demo · Voice-over"), languages: ["es"],
    },
    {
      _id: "work-demo-rioplatense", area: "locucion", format: "audio", voiceCategory: "comercial", order: 2, featured: true,
      audioFile: await file("demo-rioplatense.mp3"),
      title: l("Rioplatense", "Rioplatense"), credits: l("Demo comercial · Acento argentino", "Commercial demo · Argentine accent"), languages: ["es"],
    },
    {
      _id: "work-demo-rioplatense-2", area: "locucion", format: "audio", order: 3, featured: false,
      audioFile: await file("demo-rioplatense-2.mp3"),
      title: l("Rioplatense, segunda demo", "Rioplatense, second demo"), credits: l("Demo de locución · Acento argentino", "Voice-over demo · Argentine accent"), languages: ["es"],
    },
    {
      _id: "work-demo-tv-host", area: "conduccion", format: "video", order: 1, featured: true,
      videoFile: await file("demo-tv-host.mp4"), image: tvPoster,
      imageAlt: l("Rocío conduciendo en el escenario de la Copa América del Helado Artesanal", "Rocío hosting on stage at the Copa América del Helado Artesanal"),
      title: l("Demo de conducción", "Hosting demo reel"), credits: l("Eventos en vivo, streaming y televisión", "Live events, streaming and television"), languages: ["es"],
    },
    {
      _id: "work-reel-english", area: "conduccion", format: "video", order: 2, featured: true,
      videoFile: await file("reel-english.mp4"), image: reelPoster,
      imageAlt: l("Rocío presentando en inglés con subtítulos en dos idiomas", "Rocío presenting in English with captions in two languages"),
      title: l("Reel en inglés", "English reel"), credits: l("Presentación bilingüe · Clima y viajes por Argentina", "Bilingual presenting · Weather and travel across Argentina"), languages: ["en", "es"],
    },
    {
      _id: "work-escenario", area: "conduccion", format: "photo", order: 3, featured: true, image: stage,
      imageAlt: l("Rocío conduciendo en vivo, riendo, con micrófono de vincha", "Rocío hosting live, laughing, with a headset microphone"),
      title: l("Copa América del Helado Artesanal", "Copa América del Helado Artesanal"), credits: l("Conducción y animación en vivo", "Live hosting"), languages: ["es"],
    },
    {
      _id: "work-mundial-2026", area: "periodismo", format: "link", order: 1, featured: true, url: YOUTUBE, image: mundial,
      imageAlt: l("Portada de video: visita al hotel de la Selección Argentina en Kansas City", "Video cover: visiting the Argentina team hotel in Kansas City"),
      title: l("Mundial 2026 · Kansas City", "World Cup 2026 · Kansas City"), credits: l("Visita al hotel de la Selección Argentina · YouTube", "Visiting the Argentina team hotel · YouTube"), languages: ["es"],
    },
    {
      _id: "work-presentes-stream", area: "periodismo", format: "photo", order: 2, featured: true, image: presentes,
      imageAlt: l("Rocío con el micrófono de Presentes Stream frente a un cartel de neón", "Rocío holding a Presentes Stream microphone in front of a neon sign"),
      title: l("Presentes Stream", "Presentes Stream"), credits: l("Host de streaming y entrevistadora movilera", "Streaming host and roving interviewer"), languages: ["es"],
    },
    {
      _id: "work-pronostico", area: "periodismo", format: "photo", order: 3, featured: false, image: forecast,
      imageAlt: l("Rocío presentando el pronóstico frente a un mapa del tiempo", "Rocío presenting the forecast beside a weather map"),
      title: l("Presentadora del tiempo", "Weather presenter"), credits: l("Pronóstico en estudio de televisión", "Forecast in a television studio"), languages: ["es"],
    },
    {
      _id: "work-estudio-tv", area: "periodismo", format: "photo", order: 4, featured: false, image: studio2,
      imageAlt: l("Rocío en un estudio de televisión, vista desde detrás de la cámara", "Rocío in a television studio, seen from behind the camera"),
      title: l("En el estudio", "In the studio"), credits: l("Detrás de cámara, televisión", "Behind the camera, television"), languages: ["es"],
    },
  ];
  for (const w of works) docs.push({ _type: "work", ...w });

  ["El Doce", "Cadena 3", "Canal C", "Showsport"].forEach((name, i) =>
    docs.push({ _id: `outlet-${name.toLowerCase().replace(/\s+/g, "-")}`, _type: "outlet", name, order: i + 1 }),
  );

  console.log(`Creando ${docs.length} documentos (los existentes no se tocan)…`);
  const tx = client.transaction();
  for (const d of docs) tx.createIfNotExists(d);
  await tx.commit();
  console.log("Listo.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
