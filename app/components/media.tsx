"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "../content/work";
import { QUIET_MEDIA, STOP_MEDIA } from "./audio";
import { ArrowIcon, CloseIcon, PlayIcon, SoundOffIcon, SoundOnIcon } from "./icons";
import { SanityImg } from "./sanity-image";

type Labels = { play: string; close: string; watch: string; open: string; soundOn?: string; soundOff?: string };

/**
 * Pause every other player before one starts: one thing sounds at a time. A video that plays on
 * its own (data-solo) keeps moving and only falls silent.
 */
function silenceOthers(except?: HTMLVideoElement | null) {
  window.dispatchEvent(new Event(STOP_MEDIA));
  document.querySelectorAll("video").forEach((v) => {
    if (v === except) return;
    if (v.dataset.solo !== undefined) v.muted = true;
    else v.pause();
  });
}

/**
 * A video that starts by itself: muted, looping, inline, and only while it is on screen (it does
 * not even load until it gets close). Under reduced motion it waits still on its cover until the
 * visitor presses play. One button turns the sound on and off.
 */
function VideoSolo({ src, title, labels }: { src: string; title: string; labels: Labels }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wanted = !reduce;
    setStill(reduce);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && wanted) {
          v.preload = "auto";
          v.play().catch(() => setStill(true));
        } else if (!e.isIntersecting) {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    const onPlay = () => {
      wanted = true;
      setStill(false);
    };
    const onStop = () => {
      v.muted = true;
      setMuted(true);
    };
    const onVolume = () => setMuted(v.muted);
    v.addEventListener("play", onPlay);
    v.addEventListener("volumechange", onVolume);
    window.addEventListener(STOP_MEDIA, onStop);
    return () => {
      io.disconnect();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("volumechange", onVolume);
      window.removeEventListener(STOP_MEDIA, onStop);
    };
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    if (v.muted) {
      silenceOthers(v);
      v.muted = false;
      if (v.paused) v.play().catch(() => {});
    } else {
      v.muted = true;
    }
    setMuted(v.muted);
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        className="tile-solo"
        data-solo=""
        muted
        loop
        playsInline
        preload="none"
        aria-label={title}
      />
      {still ? (
        <button
          type="button"
          className="tile-play"
          onClick={() => ref.current?.play().catch(() => {})}
          aria-label={`${labels.play}: ${title}`}
        >
          <PlayIcon />
        </button>
      ) : (
        <button
          type="button"
          className="tile-sonido"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? (labels.soundOn ?? "Sound on") : (labels.soundOff ?? "Mute")}
        >
          {muted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
      )}
    </>
  );
}

/**
 * A YouTube video that plays by itself over its cover: muted, looping, without YouTube's controls,
 * and only while it is on screen. The frame does not load until the section comes near, and under
 * reduced motion it never loads: the cover stays as a link. Pressing the picture opens the video
 * on YouTube; one button turns the sound on and off.
 */
export function YoutubeSolo({
  id,
  title,
  cover,
  labels,
}: {
  id: string;
  title: string;
  cover: React.ReactNode;
  labels: Labels;
}) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const watch = `https://www.youtube.com/watch?v=${id}`;

  const send = (func: string, args: unknown[] = []) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");

  // Once the player is up: no subtitles over the picture (it plays muted, as an image).
  const onReady = () => {
    setReady(true);
    for (const wait of [800, 2500, 6000]) {
      window.setTimeout(() => {
        send("unloadModule", ["captions"]);
        send("unloadModule", ["cc"]);
      }, wait);
    }
  };

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          send("playVideo");
        } else {
          send("pauseVideo");
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    io.observe(el);
    const quiet = () => {
      send("mute");
      setMuted(true);
    };
    window.addEventListener(STOP_MEDIA, quiet);
    window.addEventListener(QUIET_MEDIA, quiet);
    return () => {
      io.disconnect();
      window.removeEventListener(STOP_MEDIA, quiet);
      window.removeEventListener(QUIET_MEDIA, quiet);
    };
  }, []);

  const toggleSound = () => {
    if (muted) {
      silenceOthers();
      send("unMute");
      send("playVideo");
      setMuted(false);
    } else {
      send("mute");
      setMuted(true);
    }
  };

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: id,
    controls: "0",
    playsinline: "1",
    rel: "0",
    iv_load_policy: "3",
    disablekb: "1",
    cc_load_policy: "0",
    enablejsapi: "1",
  });

  return (
    <div ref={box} className="tile-media yt-solo" data-ready={ready}>
      {cover}
      {load && (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={onReady}
        />
      )}
      <a className="yt-solo-link" href={watch} target="_blank" rel="noreferrer">
        <span className="sr-only">
          {labels.watch}: {title}
        </span>
      </a>
      {ready && (
        <button
          type="button"
          className="tile-sonido"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? (labels.soundOn ?? "Sound on") : (labels.soundOff ?? "Mute")}
        >
          {muted ? <SoundOffIcon /> : <SoundOnIcon />}
        </button>
      )}
    </div>
  );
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
  autoplay = false,
}: {
  item: WorkItem;
  labels: Labels;
  sizes: string;
  /** Name the area in the credits line; only where pieces from several areas sit together. */
  showArea?: boolean;
  /** A video file plays by itself, muted and looping, instead of waiting behind a play button. */
  autoplay?: boolean;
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

  if (autoplay && item.format === "video" && item.videoUrl) {
    return (
      <figure className="tile tile--solo" style={{ "--ratio": item.ratio } as React.CSSProperties}>
        <div className="tile-media">
          {media}
          <VideoSolo src={item.videoUrl} title={item.title} labels={labels} />
        </div>
        <figcaption className="tile-caption">{captionText}</figcaption>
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
