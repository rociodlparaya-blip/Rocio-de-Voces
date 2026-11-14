"use client";

import { useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

type Props = {
  label: string;
  names: string[];
  labels: { play: string; pause: string };
};

/** Copies of the names in one half of the track; enough to cover the widest screens. */
const REPEAT = 6;

/**
 * On air: a full-width news ticker over the foot of the cover, the media she has worked in sliding
 * by. The track holds two identical halves and moves by one half, so the loop has no seam. Screen
 * readers get the plain list once; the moving track is hidden from them. It can be paused, and it
 * stands still for visitors who ask for less motion.
 */
export function AlAire({ label, names, labels }: Props) {
  const [paused, setPaused] = useState(false);
  const half = Array.from({ length: REPEAT }, () => names).flat();

  return (
    <aside className={paused ? "al-aire is-paused" : "al-aire"} aria-label={label}>
      <p className="al-aire-label">{label}</p>
      <ul className="sr-only">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <div className="al-aire-cinta" aria-hidden="true">
        <div className="al-aire-pista">
          {[0, 1].map((h) => (
            <ul key={h}>
              {half.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="al-aire-pausa"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? labels.play : labels.pause}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </aside>
  );
}
