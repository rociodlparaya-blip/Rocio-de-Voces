"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

type Props = {
  label: string;
  names: readonly string[];
  labels: { play: string; pause: string };
};

/** Copies of the names in one half of the track; enough to cover the widest screens. */
const REPEAT = 4;

/**
 * The strip at the foot of the cover: who she is, passing slowly in small capitals. The track holds
 * two identical halves and moves by one half, so the loop has no seam. Screen readers get the plain
 * list once; the moving track is hidden from them. It can be paused, and it stands still for
 * visitors who ask for less motion.
 */
export function AlAire({ label, names, labels }: Props) {
  const [paused, setPaused] = useState(false);
  const half = Array.from({ length: REPEAT }, () => names).flat();

  // PREVIEW, to be removed once the looks are chosen: ?cinta=2 or ?cinta=3 shows the other two
  // takes on this strip, and ?titulo=2 or ?titulo=3 the other two widths of the name above it.
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const v = q.get("cinta");
    if (v) ref.current?.setAttribute("data-v", v);
    const titulo = q.get("titulo");
    if (titulo) document.documentElement.dataset.titulo = titulo;
  }, []);

  return (
    <aside ref={ref} className={paused ? "al-aire is-paused" : "al-aire"} aria-label={label}>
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
