import { imageSize, imageUrl } from "@/sanity/lib/image";
import type { AreaKey, SanityImage, Work, WorkFormat } from "@/sanity/lib/types";
import type { Lang } from "../i18n";
import { tr, youtubeId } from "./text";
import { ui } from "./ui";

/** A piece of work, already in the visitor's language, ready for a tile or a row. */
export type WorkItem = {
  id: string;
  area: AreaKey;
  format: WorkFormat;
  kind: string;
  title: string;
  credits: string;
  description: string;
  image: SanityImage | null;
  imageAlt: string;
  /** Width ÷ height of what the tile shows. */
  ratio: number;
  poster: string | null;
  videoUrl: string | null;
  audioUrl: string | null;
  youtube: string | null;
  url: string | null;
  languages: string[];
  voiceCategory: string | null;
};

export function toItem(w: Work, lang: Lang): WorkItem {
  const t = ui[lang];
  const yt = w.format === "youtube" ? youtubeId(w.youtubeUrl) : null;
  const size = w.image ? imageSize(w.image) : null;
  const ratio = size ? size.width / size.height : w.format === "audio" ? 1 : 16 / 9;
  return {
    id: w._id,
    area: w.area,
    format: w.format,
    kind: t.areaNames[w.area] ?? "",
    title: tr(w.title, lang),
    credits: tr(w.credits, lang),
    description: tr(w.description, lang),
    image: w.image,
    imageAlt: tr(w.imageAlt, lang) || tr(w.title, lang),
    ratio,
    poster: w.image ? imageUrl(w.image).width(1280).url() : yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null,
    videoUrl: w.videoUrl,
    audioUrl: w.audioUrl,
    youtube: yt,
    url: w.format === "youtube" ? w.youtubeUrl : w.url,
    languages: (w.languages ?? []).map((l) => t.langTags[l]),
    voiceCategory: w.voiceCategory,
  };
}

export const isVisual = (w: WorkItem) => w.format !== "audio";
