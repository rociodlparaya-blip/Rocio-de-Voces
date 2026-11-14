"use client";

import Image from "next/image";
import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { portadaCapas as capas } from "../content/portada-capas";

/** The stage is a little wider than the cover so the background can sink without showing its edge. */
const SIZES = "(orientation: portrait) 150vw, 104vw";

const STILL = "(prefers-reduced-motion: reduce)";
const motionAllowed = () => !window.matchMedia(STILL).matches;
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(STILL);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

type Props = {
  /** The cover photo itself; it is what shows at rest, and stays underneath the layers. */
  base: ReactNode;
  /** Her outline, drawn by the server. */
  outline: ReactNode;
  focal: { x: number; y: number };
};

/**
 * The cover in depth. Her figure and the stage behind her are separate layers of the same photo,
 * shown only once the page scrolls: then the background falls out of focus while she stays sharp.
 * At rest the photo itself shows, untouched. Visitors who ask for less motion get the still photo
 * and the layers never load.
 */
export function PortadaCapas({ base, outline, focal }: Props) {
  const mounted = useSyncExternalStore(watchMotion, motionAllowed, () => false);
  const [loaded, setLoaded] = useState(0);
  const deep = mounted && loaded >= 2;

  const onLoad = () => setLoaded((n) => n + 1);
  const style = {
    "--fx": focal.x,
    "--fy": focal.y,
    "--ratio": capas.width / capas.height,
  } as CSSProperties;

  return (
    <div className={deep ? "portada-stage is-deep" : "portada-stage"} style={style}>
      <div className="capa capa--fondo">
        {base}
        {mounted && <Image className="capa-img" src={capas.fondo} alt="" fill sizes={SIZES} onLoad={onLoad} />}
      </div>
      <div className="capa capa--figura">
        {mounted && <Image className="capa-img" src={capas.figura} alt="" fill sizes={SIZES} onLoad={onLoad} />}
        {outline}
      </div>
    </div>
  );
}
