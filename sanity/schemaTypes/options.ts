// Shared option lists. The `value` is what the site reads; the `title` is what Rocío sees in the panel.

export const AREAS = [
  { title: "Periodismo y coberturas", value: "periodismo" },
  { title: "Locución y voces", value: "locucion" },
  { title: "Conducción y entrevistas", value: "conduccion" },
  { title: "Marcas y contenido", value: "marcas" },
] as const;

export type AreaKey = (typeof AREAS)[number]["value"];

export const FORMATS = [
  { title: "Video de YouTube", value: "youtube" },
  { title: "Video (archivo)", value: "video" },
  { title: "Demo de audio", value: "audio" },
  { title: "Foto", value: "photo" },
  { title: "Enlace a otro sitio", value: "link" },
] as const;

export const VOICE_CATEGORIES = [
  { title: "Comercial", value: "comercial" },
  { title: "Institucional", value: "institucional" },
  { title: "Narraciones", value: "narracion" },
  { title: "Otros", value: "otros" },
] as const;

export const WORK_LANGUAGES = [
  { title: "Español", value: "es" },
  { title: "Inglés", value: "en" },
] as const;

export const OFFER_KINDS = [
  { title: "Curso", value: "curso" },
  { title: "Asesoría / coaching", value: "asesoria" },
  { title: "Curso en Hotmart", value: "hotmart" },
  { title: "Conversaciones en inglés", value: "ingles" },
  { title: "Merchandising", value: "merch" },
] as const;

export const OFFER_MODALITIES = [
  { title: "Presencial", value: "presencial" },
  { title: "Online", value: "online" },
  { title: "Presencial y online", value: "hibrido" },
] as const;

export const SOCIAL_PLATFORMS = [
  { title: "Instagram", value: "instagram" },
  { title: "WhatsApp", value: "whatsapp" },
  { title: "YouTube", value: "youtube" },
  { title: "Facebook", value: "facebook" },
  { title: "TikTok", value: "tiktok" },
  { title: "LinkedIn", value: "linkedin" },
  { title: "SoundCloud", value: "soundcloud" },
  { title: "Media kit", value: "mediakit" },
  { title: "Otra", value: "otra" },
] as const;
