"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type Track = { id: string; src: string };

type AudioState = {
  current: string | null;
  playing: boolean;
  time: number;
  duration: number;
  toggle: (track: Track) => void;
  seek: (track: Track, seconds: number) => void;
  stop: () => void;
};

const AudioCtx = createContext<AudioState | null>(null);

export function useDemoAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useDemoAudio must be used inside <AudioProvider>");
  return ctx;
}

/** Pauses every video on the page: one thing sounds at a time. */
export const STOP_MEDIA = "media:stop";

/** Asks the videos that play by themselves to fall silent (they keep moving). */
export const QUIET_MEDIA = "media:quiet";

export function AudioProvider({ children }: { children: ReactNode }) {
  const el = useRef<HTMLAudioElement | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // One <audio> for the whole site, so only one demo ever sounds at a time.
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    el.current = audio;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      setPlaying(false);
      setTime(0);
    };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnd);
    const onStop = () => audio.pause();
    window.addEventListener(STOP_MEDIA, onStop);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnd);
      window.removeEventListener(STOP_MEDIA, onStop);
    };
  }, []);

  const load = useCallback(
    (track: Track) => {
      const audio = el.current;
      if (!audio) return null;
      if (current !== track.id) {
        audio.src = track.src;
        setCurrent(track.id);
        setTime(0);
        setDuration(0);
      }
      return audio;
    },
    [current],
  );

  const toggle = useCallback(
    (track: Track) => {
      const audio = el.current;
      if (!audio) return;
      if (current === track.id && !audio.paused) {
        audio.pause();
        return;
      }
      // A demo and a video never talk over each other.
      // A looping video that plays on its own only falls silent; the others stop.
      document.querySelectorAll("video").forEach((v) => (v.dataset.solo !== undefined ? (v.muted = true) : v.pause()));
      window.dispatchEvent(new Event(QUIET_MEDIA));
      load(track)?.play().catch(() => setPlaying(false));
    },
    [current, load],
  );

  const stop = useCallback(() => el.current?.pause(), []);

  const seek = useCallback(
    (track: Track, seconds: number) => {
      const audio = load(track);
      if (!audio) return;
      audio.currentTime = seconds;
      setTime(seconds);
    },
    [load],
  );

  const value = useMemo<AudioState>(
    () => ({ current, playing, time, duration, toggle, seek, stop }),
    [current, playing, time, duration, toggle, seek, stop],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/* ---- Per-file facts, measured once in the browser and kept for the session ---- */

const durations = new Map<string, Promise<number>>();

/** Length of an audio file, read from its metadata only. */
export function useAudioDuration(src: string) {
  const [value, setValue] = useState<number | null>(null);
  useEffect(() => {
    let alive = true;
    if (!durations.has(src)) {
      durations.set(
        src,
        new Promise((resolve) => {
          const a = new Audio();
          a.preload = "metadata";
          a.onloadedmetadata = () => resolve(Number.isFinite(a.duration) ? a.duration : 0);
          a.onerror = () => resolve(0);
          a.src = src;
        }),
      );
    }
    durations.get(src)!.then((d) => alive && setValue(d));
    return () => {
      alive = false;
    };
  }, [src]);
  return value;
}

const peaksCache = new Map<string, Promise<number[]>>();
const BARS = 96;

/** Her waveform: RMS of the real file in 96 buckets, normalised to 0–1. Decoded only once a demo is opened. */
export function usePeaks(src: string, enabled: boolean) {
  const [peaks, setPeaks] = useState<number[] | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    if (!peaksCache.has(src)) {
      peaksCache.set(
        src,
        fetch(src)
          .then((r) => r.arrayBuffer())
          .then((buf) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(buf))
          .then((audio) => {
            const data = audio.getChannelData(0);
            const size = Math.floor(data.length / BARS);
            const out: number[] = [];
            for (let b = 0; b < BARS; b++) {
              let sum = 0;
              for (let i = b * size; i < (b + 1) * size; i += 8) sum += data[i] * data[i];
              out.push(Math.sqrt(sum / (size / 8)));
            }
            const max = Math.max(...out) || 1;
            return out.map((v) => Math.round((v / max) * 1000) / 1000);
          })
          // Without CORS access to the file the row shows a plain progress line, never an invented waveform.
          .catch(() => [] as number[]),
      );
    }
    peaksCache.get(src)!.then((p) => alive && setPeaks(p));
    return () => {
      alive = false;
    };
  }, [src, enabled]);
  return peaks;
}
