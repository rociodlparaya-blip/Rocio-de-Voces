// Shapes returned by the queries in ./queries.ts. Every text field is { es, en }.

export type L = { es?: string | null; en?: string | null } | null;

export type SanityImage = {
  _type?: "image";
  asset?: { _ref: string; _type?: "reference" };
  hotspot?: { x: number; y: number; width: number; height: number } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
};

export type AreaKey = "periodismo" | "locucion" | "conduccion" | "marcas";
export type WorkFormat = "youtube" | "video" | "audio" | "photo" | "link";
export type VoiceCategory = "comercial" | "institucional" | "narracion" | "otros";

export type Social = { platform: string; handle?: string | null; url: string };

export type Settings = {
  tagline: L;
  heroImage: SanityImage | null;
  heroImageAlt: L;
  heroVideoUrl: string | null;
  presentation: L;
  presentationImage: SanityImage | null;
  presentationImageAlt: L;
  email: string | null;
  socials: Social[] | null;
  seoDescription: L;
};

export type Area = {
  key: AreaKey;
  title: L;
  concept: L;
  summary: L;
  intro: L;
  audience: L;
  services: L[] | null;
  languages: L;
  equipment: L;
  image: SanityImage | null;
  imageAlt: L;
  imageCaption: L;
  highlight: {
    title: L;
    body: L;
    image: SanityImage | null;
    imageAlt: L;
    /** A YouTube link that plays by itself, muted and looping, over the image. */
    video: string | null;
    url: string | null;
    linkLabel: L;
    work: Work | null;
  } | null;
  metrics: { platform: string; value: string; label: L; period: L }[] | null;
  /** Marcas: show the Instagram numbers (unset counts as on). */
  showInstagram: boolean | null;
  mediaKitUrl: string | null;
  pieces: Work[] | null;
};

export type Work = {
  _id: string;
  title: L;
  area: AreaKey;
  format: WorkFormat;
  voiceCategory: VoiceCategory | null;
  youtubeUrl: string | null;
  videoUrl: string | null;
  audioUrl: string | null;
  url: string | null;
  image: SanityImage | null;
  imageAlt: L;
  credits: L;
  description: L;
  languages: ("es" | "en")[] | null;
  date: string | null;
  featured: boolean | null;
};

export type MilestoneKind = "formacion" | "trabajo" | "cobertura";

export type Milestone = {
  _key: string;
  year: string | null;
  ongoing: boolean | null;
  kind: MilestoneKind | null;
  title: L;
  detail: L;
};

export type About = {
  heading: L;
  body: L;
  quote: L;
  portrait: SanityImage | null;
  portraitAlt: L;
  milestones: Milestone[] | null;
  formation: { title: L; detail: L }[] | null;
};

export type Outlet = {
  _id: string;
  name: string;
  role: L;
  period: string | null;
  medium: string | null;
  /** A media outlet, a brand or an event; unset counts as an outlet. */
  kind: "medio" | "marca" | "evento" | null;
  /** The area page whose "Trabajé con" strip lists it; unset follows its kind. */
  area: AreaKey | null;
};

export type OfferKind = "curso" | "asesoria" | "hotmart" | "ingles" | "merch";
export type OfferModality = "presencial" | "online" | "hibrido";

export type Offer = {
  _id: string;
  kind: OfferKind;
  title: L;
  /** Its page's address; null only for ones saved before pages existed. */
  slug: string | null;
  description: L;
  image: SanityImage | null;
  imageAlt: L;
  price: L;
  url: string | null;
  buttonLabel: L;
  modality: OfferModality | null;
  duration: L;
};

/** One course with everything its page shows. */
export type OfferDetail = Offer & {
  schedule: L;
  place: L;
  audience: L;
  outcomes: L[] | null;
  program: { _key: string; title: L; detail: L }[] | null;
  includes: L[] | null;
  body: { es?: PortableBlock[] | null; en?: PortableBlock[] | null } | null;
  _updatedAt: string;
  others: Offer[];
};

export type PortableBlock = { _type: string; _key: string; [k: string]: unknown };

export type NewsSection = {
  _id: string;
  title: L;
  slug: string;
  description: L | null;
  order: number | null;
  count: number;
};

export type PostSummary = {
  _id: string;
  title: L;
  slug: string;
  publishedAt: string;
  featured: boolean | null;
  excerpt: L;
  cover: SanityImage | null;
  coverAlt: L;
  /** She wrote the English version; otherwise /en shows the Spanish one, marked. */
  hasEn: boolean;
  section: { title: L; slug: string } | null;
};

export type Post = PostSummary & {
  coverCaption: L;
  coverCredit: string | null;
  body: { es?: PortableBlock[] | null; en?: PortableBlock[] | null } | null;
  _updatedAt: string;
  related: PostSummary[];
};

/** Which optional sections have content, so the menu only lists what exists. */
export type SiteFlags = { offers: number; posts: number };

export type InstagramShare = { key: string; share: number };

/** Her Instagram numbers over the last `periodDays` days, typed monthly by Rocío in the panel. */
export type InstagramStats = {
  username: string;
  followers: number;
  posts: number | null;
  reach: number | null;
  views: number | null;
  accountsEngaged: number | null;
  interactions: number | null;
  reelViews: number | null;
  engagement: number | null;
  countries: InstagramShare[] | null;
  cities: InstagramShare[] | null;
  ages: InstagramShare[] | null;
  gender: { female: number; male: number } | null;
  periodDays: number;
  syncedAt: string;
};
