// One drawn set: filled transport glyphs, 2.5px square-capped strokes for the rest.

type IconProps = { className?: string };

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6 3.5v17l14.5-8.5z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M5 3.5h5v17H5zM14 3.5h5v17h-5z" fill="currentColor" />
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
};

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M8.5 7H17v8.5" {...stroke} />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M3 5.5h18v13H3z" {...stroke} />
      <path d="m3.5 6.5 8.5 7 8.5-7" {...stroke} />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M8.5 8.5h11v12h-11z" {...stroke} />
      <path d="M15.5 4.5h-11v12" {...stroke} />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="m4.5 12.5 5 5 10-11" {...stroke} />
    </svg>
  );
}

export function SoundOnIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 9h4l5-4.5v15l-5-4.5h-4z" fill="currentColor" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" {...stroke} strokeLinecap="round" />
    </svg>
  );
}

export function SoundOffIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 9h4l5-4.5v15l-5-4.5h-4z" fill="currentColor" />
      <path d="m16 9.5 5 5M21 9.5l-5 5" {...stroke} />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="m6 6 12 12M18 6 6 18" {...stroke} />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M4 12h15M13 6l6 6-6 6" {...stroke} />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M20 12H5M11 6l-6 6 6 6" {...stroke} />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 7h17M3.5 12h17M3.5 17h17" {...stroke} />
    </svg>
  );
}

// Her networks, drawn in the same line as the rest of the set (not the platforms' own artwork).
const red = { ...stroke, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const SOCIAL_GLYPHS: Record<string, React.ReactNode> = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...red} />
      <circle cx="12" cy="12" r="3.8" {...red} />
      <circle cx="17" cy="7" r="1.2" fill="currentColor" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20.2 5.3 16A8.4 8.4 0 1 1 8.3 19z" {...red} />
      <path
        d="M9.2 7.6c.3 0 .6 0 .8.5l.9 2.1c.1.3 0 .5-.2.7l-.6.7c-.1.2-.2.4 0 .6.8 1.4 1.8 2.3 3.1 2.9.2.1.4.1.6-.1l.8-.9c.2-.2.4-.3.7-.2l2 1c.3.1.4.3.3.6-.2 1.2-1.2 2-2.4 2-3.5-.2-7-3.6-7.2-7.2 0-1.2.7-2.4 1.2-2.7z"
        fill="currentColor"
      />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" {...red} />
      <path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" />
    </>
  ),
  facebook: (
    <path
      d="M13.4 21v-7.7h2.7l.4-3.2h-3.1V8.2c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4v3.2h2.7V21z"
      fill="currentColor"
    />
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" {...red} />
      <path d="M8.3 10.6V16.5M11.9 16.5v-5.9M11.9 13.2c0-1.7 1-2.7 2.3-2.7s2.2.9 2.2 2.6v3.4" {...red} />
      <circle cx="8.3" cy="7.6" r="1.2" fill="currentColor" />
    </>
  ),
  tiktok: <path d="M13 3.5v11.3a3.3 3.3 0 1 1-3.3-3.3M13 3.5c.4 2.6 2.2 4.3 4.8 4.5" {...red} />,
  soundcloud: (
    <>
      <path d="M3 13.5v3M5.7 11v5.5M8.4 9.5v7" {...red} />
      <path d="M11.2 16.5V8.3a5.2 5.2 0 0 1 9 3.3 2.5 2.5 0 0 1 .3 4.9z" {...red} />
    </>
  ),
  mediakit: (
    <>
      <path d="M6 3.5h8.5l3.5 3.5v13.5H6z" {...red} />
      <path d="M9 11h6M9 14.5h6M9 18h3.5" {...red} />
    </>
  ),
};

/** The line glyph of one of her networks; the web icon for anything else. */
export function SocialIcon({ platform, className }: IconProps & { platform: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {SOCIAL_GLYPHS[platform] ?? (
        <>
          <circle cx="12" cy="12" r="8.5" {...red} />
          <path d="M3.5 12h17M12 3.5c2.4 2.6 2.4 14.4 0 17M12 3.5c-2.4 2.6-2.4 14.4 0 17" {...red} />
        </>
      )}
    </svg>
  );
}
