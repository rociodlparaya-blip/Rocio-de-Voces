import { PortableText, type PortableTextComponents } from "next-sanity";
import type { PortableBlock, SanityImage } from "@/sanity/lib/types";
import { youtubeId } from "../content/text";
import { ui } from "../content/ui";
import type { WorkItem } from "../content/work";
import type { Lang } from "../i18n";
import { ArrowIcon } from "./icons";
import { WorkTile } from "./media";
import { SanityImg } from "./sanity-image";

type Img = SanityImage & { _key?: string; alt?: string; caption?: string; credit?: string };

const INSTAGRAM = /instagram\.com\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/i;

function Credit({ caption, credit, lang, many }: { caption?: string; credit?: string; lang: Lang; many?: boolean }) {
  if (!caption && !credit) return null;
  return (
    <figcaption>
      {caption}
      {credit && (
        <span className="story-credit">
          {many ? ui[lang].news.photos : ui[lang].news.photo}: {credit}
        </span>
      )}
    </figcaption>
  );
}

/** A YouTube video plays in place, like every other video on the site; Instagram shows its own embed. */
function Embed({ url, caption, lang }: { url: string; caption?: string; lang: Lang }) {
  const t = ui[lang];
  const yt = youtubeId(url);
  if (yt) {
    const isShort = /\/shorts\//.test(url);
    const item: WorkItem = {
      id: yt,
      area: "periodismo",
      format: "youtube",
      kind: "",
      title: caption ?? "",
      credits: "",
      description: "",
      image: null,
      imageAlt: caption ?? "",
      ratio: isShort ? 9 / 16 : 16 / 9,
      poster: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`,
      videoUrl: null,
      audioUrl: null,
      youtube: yt,
      url,
      languages: [],
      voiceCategory: null,
    };
    return (
      <div className={isShort ? "story-embed story-embed--short" : "story-embed"}>
        <WorkTile item={item} labels={t.player} sizes="(max-width: 900px) 92vw, 720px" />
      </div>
    );
  }
  const ig = INSTAGRAM.exec(url);
  if (ig) {
    return (
      <figure className="story-embed story-embed--ig">
        <iframe
          src={`https://www.instagram.com/${ig[1]}/${ig[2]}/embed/`}
          title={caption || t.news.watchInstagram}
          loading="lazy"
          allowFullScreen
        />
        <figcaption>
          {caption}
          <a className="link-arrow" href={url} target="_blank" rel="noreferrer">
            {t.news.watchInstagram}
            <ArrowIcon />
          </a>
        </figcaption>
      </figure>
    );
  }
  return null;
}

function components(lang: Lang): PortableTextComponents {
  return {
    types: {
      storyImage: ({ value }: { value: Img }) =>
        value?.asset ? (
          <figure className="story-figure">
            <SanityImg image={value} alt={value.alt ?? ""} sizes="(max-width: 900px) 92vw, 880px" />
            <Credit caption={value.caption} credit={value.credit} lang={lang} />
          </figure>
        ) : null,
      // Pictures added before the story types existed.
      image: ({ value }: { value: Img }) =>
        value?.asset ? (
          <figure className="story-figure">
            <SanityImg image={value} alt={value.alt ?? ""} sizes="(max-width: 900px) 92vw, 880px" />
          </figure>
        ) : null,
      gallery: ({ value }: { value: { images?: Img[]; caption?: string; credit?: string } }) => {
        const images = (value?.images ?? []).filter((i) => i.asset);
        if (images.length === 0) return null;
        return (
          <figure className="story-gallery" data-count={images.length}>
            <ul>
              {images.map((img, i) => (
                <li key={img._key ?? i}>
                  <div className="story-gallery-pic">
                    <SanityImg image={img} alt={img.alt ?? ""} sizes="(max-width: 600px) 92vw, 440px" fill />
                  </div>
                  {img.caption && <span className="story-gallery-cap">{img.caption}</span>}
                </li>
              ))}
            </ul>
            <Credit caption={value.caption} credit={value.credit} lang={lang} many />
          </figure>
        );
      },
      embed: ({ value }: { value: { url?: string; caption?: string } }) =>
        value?.url ? <Embed url={value.url} caption={value.caption} lang={lang} /> : null,
      pullQuote: ({ value }: { value: { text?: string; author?: string } }) =>
        value?.text ? (
          <figure className="story-pull">
            <blockquote>{value.text}</blockquote>
            {value.author && <figcaption>{value.author}</figcaption>}
          </figure>
        ) : null,
    },
    marks: {
      link: ({ value, children }) => {
        const external = value?.href?.startsWith("http");
        return (
          <a href={value?.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
            {children}
          </a>
        );
      },
    },
  };
}

/** The text of a story in a reading column; photos, galleries and videos step out a little wider. */
export function StoryBody({ blocks, lang, textLang }: { blocks: PortableBlock[]; lang: Lang; textLang?: string }) {
  return (
    <div className="story-body" lang={textLang}>
      <PortableText value={blocks} components={components(lang)} />
    </div>
  );
}
