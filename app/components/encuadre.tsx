"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  className: string;
  labelledBy: string;
  children: ReactNode;
};

const FPS = 25;
const two = (n: number) => String(n).padStart(2, "0");
const timecode = (ms: number) => {
  const f = Math.floor((ms / 1000) * FPS);
  return `${two(Math.floor(f / (FPS * 3600)))}:${two(Math.floor(f / (FPS * 60)) % 60)}:${two(Math.floor(f / FPS) % 60)}:${two(f % FPS)}`;
};

/**
 * Her presentation seen through a TV camera's viewfinder: corner marks frame the whole section, a
 * REC light, a running timecode, an audio meter and the two languages she works in. Recording
 * starts the first time the section comes into view; the timecode only runs while it is on screen
 * and stands still at zero for visitors who ask for less motion. The finder is decoration only.
 */
export function Encuadre({ className, labelledBy, children }: Props) {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let started = 0;
    let shown = 0; // ms already recorded before the section last left the screen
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
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} className={`${className} encuadre`} aria-labelledby={labelledBy}>
      {children}
      <div className="encuadre-visor" aria-hidden="true">
        <span className="encuadre-esquina encuadre-esquina--ai" />
        <span className="encuadre-esquina encuadre-esquina--ad" />
        <span className="encuadre-esquina encuadre-esquina--bi" />
        <span className="encuadre-esquina encuadre-esquina--bd" />
        <span className="encuadre-rec">REC</span>
        <span className="encuadre-tc" ref={clock}>
          00:00:00:00
        </span>
        <span className="encuadre-audio">
          <span className="encuadre-vumetro">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </span>
          Audio
        </span>
        <span className="encuadre-idiomas">
          <b>ES</b>
          <b>EN</b>
        </span>
      </div>
    </section>
  );
}
