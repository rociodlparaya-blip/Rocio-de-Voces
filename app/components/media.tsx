"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "../content/work";
import { STOP_MEDIA } from "./audio";
import { ArrowIcon, CloseIcon, PlayIcon } from "./icons";
import { SanityImg } from "./sanity-image";

type Labels = { play: string; close: string; watch: string; open: string };

/** Pause every other player before one starts: one thing sounds at a time. */
function silenceOthers(except?: HTMLVideoElement | null) {
  window.dispatchEvent(new Event(STOP_MEDIA));
  document.querySelectorAll("video").forEach((v) => v !== except && v.pause());
}

/**
 * One piece of work at its own proportions. Videos and YouTube play in place, inside the tile;
 * links open the original; photos just show.
 */
export function WorkTile({
  item,
  labels,
  sizes,
  showArea = false,
}: {
  item: WorkItem;
  labels: Labels;
  sizes: string;
  /** Name the area in the credits line; only where pieces from several areas sit together. */
  showArea?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const playable = item.format === "video" ? !!item.videoUrl : item.format === "youtube" ? !!item.youtube : false;

  useEffect(() => {
    if (!open) return;
    const close = () => item.format === "youtube" && setOpen(false);
    window.addEventListener(STOP_MEDIA, close);
    return () => window.removeEventListener(STOP_MEDIA, close);
  }, [open, item.format]);

  const media = item.image ? (
    <SanityImg image={item.image} alt={item.imageAlt} sizes={sizes} fill />
  ) : item.poster ? (
    // eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube
    <img src={item.poster} alt={item.imageAlt} loading="lazy" className="tile-img" />
  ) : null;

  const credits = [showArea ? item.kind : "", item.credits].filter(Boolean).join(" · ");
  const isLink = item.format === "link" && !!item.url;

  const captionText = (
    <>
      <span className="tile-title">
        {item.title}
        {/* A link tile says it leaves the site beside its title, never over the picture. */}
        {isLink && <ArrowIcon />}
      </span>
      {credits && <span className="tile-credits">{credits}</span>}
    </>
  );

  if (isLink) {
    return (
      <figure className="tile tile--link" style={{ "--ratio": item.ratio } as React.CSSProperties}>
        <a className="tile-link" href={item.url!} target="_blank" rel="noreferrer">
          <span className="tile-media">
            {media}
            <span className="sr-only">{labels.open}:</span>
          </span>
          <span className="tile-caption">{captionText}</span>
        </a>
      </figure>
    );
  }

  return (
    <figure className="tile" data-open={open} style={{ "--ratio": item.ratio } as React.CSSProperties}>
      <div className="tile-media">
        {open && item.format === "video" && item.videoUrl ? (
          <video
            ref={video}
            src={item.videoUrl}
            poster={item.poster ?? undefined}
            controls
            autoPlay
            playsInline
            onPlay={() => silenceOthers(video.current)}
            aria-label={item.title}
          />
        ) : open && item.youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`}
            title={item.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          media
        )}
        {playable && !open && (
          <button
            type="button"
            className="tile-play"
            onClick={() => {
              silenceOthers();
              setOpen(true);
            }}
            aria-label={`${labels.play}: ${item.title}`}
          >
            <PlayIcon />
          </button>
        )}
        {open && (
          <button type="button" className="tile-close" onClick={() => setOpen(false)} aria-label={labels.close}>
            <CloseIcon />
          </button>
        )}
      </div>
      <figcaption className="tile-caption">{captionText}</figcaption>
    </figure>
  );
}

/** A plain grid of tiles at their own proportions. */
export function TileGrid({ items, labels, showArea = false }: { items: WorkItem[]; labels: Labels; showArea?: boolean }) {
  // The track follows the work on hand: two pieces fill two columns instead of leaving a gap.
  const cols = Math.min(items.length, 3);
  return (
    <ul className="tile-grid" data-cols={cols}>
      {items.map((item) => (
        <li key={item.id}>
          <WorkTile
            item={item}
            labels={labels}
            sizes={cols === 1 ? "(max-width: 900px) 92vw, 60vw" : "(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 30vw"}
            showArea={showArea}
          />
        </li>
      ))}
    </ul>
  );
}
