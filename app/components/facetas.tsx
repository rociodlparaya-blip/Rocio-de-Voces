import Link from "next/link";
import type { CSSProperties } from "react";

/**
 * The five ways she communicates, as named in her presentation, each with a drawn pictogram in the
 * site's icon stroke (2.5px, square caps). Every path carries pathLength=1 so the set can draw
 * itself in when the section comes into view.
 */

export type Faceta = "periodismo" | "locucion" | "entrevistas" | "conduccion" | "contenido";
export const FACETAS: Faceta[] = ["periodismo", "locucion", "entrevistas", "conduccion", "contenido"];

const glyphs: Record<Faceta, string[]> = {
  // a reporter's notebook, spiral on top
  periodismo: ["M5 6h13v15H5z", "M8.5 3v5M11.5 3v5M14.5 3v5", "M8.5 12.5h6M8.5 16.5h4"],
  // a studio microphone on its cradle
  locucion: ["M12 2.5a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0v-6a3 3 0 0 1 3-3z", "M6 11a6 6 0 0 0 12 0", "M12 17v4.5M8.5 21.5h7"],
  // two people talking
  entrevistas: ["M2.5 3.5h12v8.5H8l-3 3v-3H2.5z", "M17.5 8h4v9.5h-2v3l-3-3h-6V15"],
  // a TV camera
  conduccion: ["M2.5 8.5h12.5v10H2.5z", "M15 12l6.5-3.5v10L15 15", "M5.5 8.5v-3h6.5v3"],
  // a phone playing a reel
  contenido: ["M6.5 2.5h11v19h-11z", "M10.5 9v6l5-3z"],
};

type Props = { label: string; names: Record<Faceta, string>; hrefs: Record<Faceta, string> };

export function Facetas({ label, names, hrefs }: Props) {
  return (
    <ul className="facetas" aria-label={label}>
      {FACETAS.map((f, i) => (
        <li key={f} className={`faceta faceta--${f}`} style={{ "--i": i } as CSSProperties}>
          <Link href={hrefs[f]}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              {glyphs[f].map((d) => (
                <path key={d} d={d} pathLength={1} />
              ))}
            </svg>
            {names[f]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
