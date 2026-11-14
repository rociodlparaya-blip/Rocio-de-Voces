"use client";

import { useEffect, useRef } from "react";

/** Optional silent loop behind the name. It never plays for visitors who asked for less motion. */
export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => (still.matches ? v.pause() : v.play().catch(() => {}));
    apply();
    still.addEventListener("change", apply);
    return () => still.removeEventListener("change", apply);
  }, []);
  return <video ref={ref} className="portada-video" src={src} poster={poster} muted loop playsInline aria-hidden="true" />;
}
