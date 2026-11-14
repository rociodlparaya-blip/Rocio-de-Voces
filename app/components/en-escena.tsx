"use client";

import { useEffect } from "react";

/**
 * Brings the parts named by `selector` into focus the first time they come up the screen. Only parts
 * still below the fold when the page mounts are held back (`data-escena="off"`), so nothing in view
 * ever blinks, a failed script leaves everything visible, and visitors who ask for less motion get
 * the page still. The choreography itself lives in the CSS.
 */
export function EnEscena({ selector }: { selector: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.escena = "on";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of document.querySelectorAll<HTMLElement>(selector)) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.88) continue;
      el.dataset.escena = "off";
      io.observe(el);
    }
    return () => io.disconnect();
  }, [selector]);

  return null;
}
