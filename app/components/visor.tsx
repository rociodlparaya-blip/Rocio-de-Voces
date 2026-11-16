"use client";

import { useEffect, useRef, type ReactNode } from "react";

const FPS = 25;
const two = (n: number) => String(n).padStart(2, "0");
const timecode = (ms: number) => {
  const f = Math.floor((ms / 1000) * FPS);
  return `${two(Math.floor(f / (FPS * 3600)))}:${two(Math.floor(f / (FPS * 60)) % 60)}:${two(Math.floor(f / FPS) % 60)}:${two(f % FPS)}`;
};

/**
 * A photo seen through a TV camera's viewfinder: corner marks, a REC light and a running timecode
 * drawn over it. Recording starts the first time the photo comes into view; the timecode only runs
 * while it is on screen and stands still at zero for visitors who ask for less motion. The finder
 * is decoration only.
 */
export function Visor({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let started = 0;
    let shown = 0; // ms already recorded before the photo last left the screen
    const tick = (now: number) => {
      if (clock.current) clock.current.textContent = timecode(shown + now - started);
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-live");
          if (still || frame) return;
          started = performance.now();
          frame = requestAnimationFrame(tick);
        } else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
          shown += performance.now() - started;
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure ref={root} className={className ? `visor ${className}` : "visor"}>
      <div className="visor-foto">{children}</div>
      <div className="visor-hud" aria-hidden="true">
        <span className="visor-esquina visor-esquina--ai" />
        <span className="visor-esquina visor-esquina--ad" />
        <span className="visor-esquina visor-esquina--bi" />
        <span className="visor-esquina visor-esquina--bd" />
        <span className="visor-rec">REC</span>
        <span className="visor-tc" ref={clock}>
          00:00:00:00
        </span>
      </div>
    </figure>
  );
}
