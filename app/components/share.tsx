"use client";

import { useState, useSyncExternalStore } from "react";
import { CheckIcon, CopyIcon } from "./icons";

type Labels = { share: string; copyLink: string; copied: string };

const noop = () => () => {};

/**
 * Sharing a story: the networks her readers use, by name, and a copy-link button. Where the device
 * has its own share sheet (most phones) one more button opens it.
 */
export function ShareBar({ url, title, labels }: { url: string; title: string; labels: Labels }) {
  const [copied, setCopied] = useState(false);
  // The device's own share sheet, where there is one; never during server rendering.
  const native = useSyncExternalStore(
    noop,
    () => typeof navigator.share === "function",
    () => false,
  );

  const u = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const networks = [
    { name: "WhatsApp", href: `https://wa.me/?text=${text}%20${u}` },
    { name: "X", href: `https://x.com/intent/post?url=${u}&text=${text}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt(labels.copyLink, url);
    }
  };

  return (
    <div className="share" role="group" aria-label={labels.share}>
      <span className="share-label">{labels.share}</span>
      <ul>
        {native && (
          <li>
            <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})}>
              {labels.share}
            </button>
          </li>
        )}
        {networks.map((n) => (
          <li key={n.name}>
            <a href={n.href} target="_blank" rel="noreferrer">
              {n.name}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copy}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? labels.copied : labels.copyLink}
          </button>
        </li>
      </ul>
      <span className="sr-only" aria-live="polite">
        {copied ? labels.copied : ""}
      </span>
    </div>
  );
}
