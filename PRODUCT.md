# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** people who hire a presenter or a voice — event organisers, corporate and institutional communications teams, production companies (productoras), brands and agencies looking for advertising voice-overs, and media outlets.
- **Their job:** decide quickly whether Rocío fits their event, campaign, or coverage; hear and see real samples; get in touch to request a quote.
- **Brands** looking for a content creator or on-camera talent (campaigns, reels, stories, collaborations).
- **Learners** interested in her courses, coaching, English conversation sessions or merchandising (later stage).
- **Rocío herself** as editor: she adds new work, demos, outlets, courses and notes through the Sanity panel at `/studio`, with no developer.

## Product Purpose

**Rocío de Voces** is the professional platform of Rocío Araya (Rocío de la Paz Araya, @rociodevoces), journalist, Licenciada en Comunicación Social, Locutora Nacional and host. Since 2026-11-05 (client document "DEVOLUCIÓN", in the repo as `DEVOLUCIÓN-1.pdf`) it grows from a one-page landing into a bilingual multi-page site: "el universo donde conviven mis diferentes formas de comunicar". It must generate work, win brand collaborations, and later sell courses and products, without boxing her into one profession.

Sitemap (ES at the root, EN under `/en`):
- **Inicio**: "Rocío de Voces" as the protagonist with the tagline "Muchas formas de comunicar. Una misma pasión."; her photo and four concepts (Periodismo, Locución, Conducción, Contenido); her first-person presentation with "Conocé más" and "Escribime"; a reel of photos and videos of her work.
- **Mis voces**: three service areas, each with its own page: Periodismo y coberturas internacionales (TV, radio, digital; Mundial 2026 in the USA prominent), Locución y voces (every voice demo, organised by category, own equipment), Conducción de eventos y entrevistas (English as a key feature). Spanish and English visible in all three.
- **Marcas y creación de contenido**: offer for brands, media kit, Instagram/Facebook/YouTube with real metrics once she supplies them.
- **Inicio order** (2026-11-08, following DEVOLUCIÓN): cover → presentation → reel → Mis voces (the three services as full chapters, ES · EN on each) → Últimas noticias (once published) → Sobre mí → brands → contact.
- **Sobre mí**: a section of Inicio since 2026-11-08 (no separate page; `/sobre-mi` redirects to `/#sobre-mi`): first-person bio, her quote, a short fact list, and "Mi recorrido", a vertical timeline of dated milestones she edits in the panel.
- **Portfolio**: photos, videos and projects, filterable by area, updatable.
- **Creemos juntos**: a short form that prepares an email to her (no sending service).
- **Noticias** (since 2026-11-09, replaces "Voces escritas"; `/noticias`, `/en/news`): her own publications as in DEVOLUCIÓN §7 ("artículos, noticias, reflexiones y contenidos vinculados con mi trabajo y mis intereses"). Sections she creates in the panel (filter chips and a page each), a front page (lead story, second line, more news), each story with photo, byline, date, reading time, rich text (subheads, quotes, pull quotes, photos, galleries, YouTube/Instagram embeds), share buttons, related stories and NewsArticle structured data. Spanish required, English optional per story; untranslated stories show on /en in Spanish, tagged. "Últimas noticias" on Inicio after Mis voces, and Noticias in the menu right after Mis voces, both only once the first story is published. `/voces-escritas` and `/en/writing` redirect to Noticias.
- **Cursos, asesorías y productos** (`/cursos`, `/en/courses`; course pages since 2026-11-11): a list grouped by kind (curso, curso online/Hotmart, asesoría, conversaciones en inglés, merch), and **every item has its own page** (`/cursos/<slug>`): kind, name, summary, photo, a celeste card with modalidad, duración, fechas, lugar and precio plus the sign-up button (sticky beside the text on desktop, first on the phone, repeated at the end), then free text (same tools as Noticias), ¿Para quién es?, Qué vas a aprender, Programa (numbered classes) and Incluye; empty fields don't show. The button goes to her own link (Hotmart, store, form) or, with none, to Creemos juntos with the course named. Course JSON-LD for courses. In the menu only once she publishes the first one.

Her own priorities (first brief): (1) understand quickly who she is and what she offers; (2) her work seen and heard, real and organised; (3) concrete opportunities, easy contact for media, productoras, brands and companies.

Success: a visitor understands who she is in seconds, finds the area that fits them, sees or hears real work, and writes to her; Rocío adds new material herself without a redesign.

## Positioning

A journalist who hosts, not just a host: radio and TV training ("las tablas") plus a digital, bilingual (Spanish/English) voice. She treats journalism as a service — content that connects and is useful, not only looks good. Self-description: "una contadora de historias". Quote: "De la radio y la tele me llevé la voz y la técnica; de las redes, la libertad de crear."

## Capabilities and Constraints

Areas in scope: Periodismo y coberturas (TV, radio, digital; móviles, entrevistas, notas, coverage for media, productoras and organisations), Locución y voces (commercial and institutional voice-over, narration; neutral Spanish, Rioplatense and English; ISER licence 13916; her own microphone and equipment, technical detail pending), Conducción de eventos y entrevistas (host, interviewer, moderator, bilingual), Contenido para marcas (content for brand networks, on-camera talent, reels/stories/posts on her own networks, commercial actions, creative proposals, personalised quotes). Later: cursos, asesorías/coaching, a Hotmart course, English conversation sessions, merchandising, each with its own link or buy button.

Language: **bilingual, with localised routes**: Spanish at `/`, English at `/en` (slugs translated). Spanish is the default.

Primary contact action: the **"Creemos juntos" form**, which prepares a mail to `rociodevoces.contenido@gmail.com` with proposal type and brief; the email itself stays visible. Secondary: Instagram, YouTube, LinkedIn, SoundCloud, Facebook, media kit.

Stack: Next.js 16 (App Router, Cache Components) + Tailwind CSS v4; content in **Sanity** (Vercel Marketplace integration, project "rocio-de-voces") with the Studio embedded at `/studio`, field-level ES/EN content, live updates on publish.

## Brand Commitments

- Name as she presents it: **Rocío de Voces** is the brand and the protagonist of the home page (2026-11-05); **Rocío Araya** is the professional behind it and signs the first-person texts. Handle **@rociodevoces**; titles "Periodista · Locutora · Conductora", "Corresponsal internacional". Tagline: "Muchas formas de comunicar. Una misma pasión."
- References from her brief: danielperalta.com.ar for how it organises and communicates the work (one page per area, short blocks with clear buttons), not its design. deportes.cba.gov.ar for the home ("¿Se puede esto?"); it blocks automated access, and the user read it as a **full-screen cover with the name over it**. Own identity: cared for, professional, minimalist and warm; photos, videos, short texts and clear buttons, never an endless page of text.
- Style pinned by the client brief: **between Brutalism and Editorial** (chosen with the future news panel in mind).
- Colour: she habitually uses **celeste (sky blue) as her main colour**, with no defined palette. The site's palette must be derived from celeste as the principal colour (confirmed by the user, 2026-10-29). Her existing pieces pair it with deep navy and a sun-gold accent.
- Revision (user, 2026-10-29): the first build's high-contrast one-ink palette (navy on saturated celeste, sun yellow, cold concrete) and its ultra-condensed poster type read as neither professional nor pretty. The user asked for **several colours that harmonise**, celeste still leading, and a **typeface that fits journalism, announcing and hosting**. The page now pairs celeste with warm papers (peach, butter, cream) on a sand ground, prints in azul marino, uses coral for action and live state, and sets headlines in Newsreader with Schibsted Grotesk for text.
- Revision (user, 2026-10-29, later): the colours were fine but should be **more Argentine**: the national colours plus a couple of complements, at a **slightly stronger tone**. The papers are now flag celeste (leading), white and Sol de Mayo gold, complemented by a deep flag blue (the cintillo) and a sunset peach; coral deepens to the sun's brown. The sand ground, azul marino ink and the type stay.
- Revision (user, 2026-11-05): serious remodel. Keep the Argentine palette and the type, but drop the brutalist poster-wall effect (tilts, halftone prints, textures, repeated posters) for a **more minimalist, professional** editorial page; her work must be visible and organised up front, and the phone experience must be strong. This supersedes the Brutalism × Editorial pin above.
- Voice: warm, direct, rioplatense Spanish; bilingual.

## Evidence on Hand

Source: Google Drive folder "SITIO WEB ROCIO ARAYA" (shared by the client).

- Bio and experience: "SOBRE MI POPURRI.pdf" — radio (locución, producción, contenido informativo), TV (presentadora y comunicadora en pantalla), host bilingüe de eventos corporativos e institucionales, guiones y storytelling para marcas (Copa América de Helado, ExpoPresentes), locución comercial (ISER 13916).
- Education: Licenciada en Comunicación Social (Universidad Católica de Santiago del Estero, 2019/2023); Locutora Nacional matriculada (ISER, Buenos Aires, 2016/2018); Técnica Superior en Periodismo (Colegio Universitario de Periodismo, Córdoba, 2014/2016); Posgrado en Relaciones Internacionales y Política Exterior (Universidad Nacional de Quilmes, en curso); Profesorado de inglés (American Institute, Río Ceballos).
- Photos: event hosting on stage with headset mic (Copa América de Helado setting), Presentes Stream selfie with branded mic, two studio portraits on green screen, Mundial 2026 thumbnails (Origin Hotel Kansas City, YouTube channel art).
- Audio demos: "Demo Neutro" (mp3), "Locutora Rioplatense Argentino" (mp3).
- Video demos on Drive (not yet on site): "DEMO TV HOST", "Demo Acento Rioplatense", "REEL English".
- Social links: LinkedIn /in/rocioaraya, YouTube @rociodevoces, Instagram @rociodevoces, Facebook RociodeVoces, SoundCloud rocioaraya, media kit beacons.ai/roaraya/mediakit.

- Client documents: "DEVOLUCIÓN" (structure and verbatim copy for Inicio, Sobre mí, Creemos juntos, Marcas, Cursos) and "Explicacion" (recommended areas, portfolio with filters, brand vs professional split).
- Outlets she names: El Doce, Cadena 3, Canal C, Showsport "y otros" (periods and roles pending from her).
- More photos on Drive: a TV studio shot from behind the camera, green-screen studio portraits, weather presenting.

Absent — must not be fabricated: testimonials, client logos beyond the brands named above, audience numbers or social metrics (the media kit blocks automated access; she supplies them), outlet periods and roles, prices, equipment specs, years of experience as a number, demo categories she has not sent (only two commercial demos exist).

## Product Principles

1. Her voice is the product: a demo or a video is one click away from the first screen.
2. Real work over adjectives: every area shows real samples or real places she worked.
3. Contact is never more than one scroll away; every area ends in a way to hire her, and the email stays visible.
4. Built to grow: new work, demos, outlets, courses, products and notes are content she adds in the panel, never a redesign.
5. Bilingual by structure: Spanish and English are visible in every area, not a footnote.
