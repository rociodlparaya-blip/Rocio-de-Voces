"use client";

import { useEffect, useState } from "react";
import { SocialIcon } from "./icons";

/**
 * Her WhatsApp, always at hand in the corner once the cover has gone by: on the landing it waits
 * for the first screen to pass so it never sits over the strip at the foot of the cover.
 */
export function WhatsAppFlotante({ url, label }: { url: string; label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <a
      className="wa-flotante"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      data-visible={visible ? "true" : "false"}
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
    >
      <SocialIcon platform="whatsapp" />
    </a>
  );
}
