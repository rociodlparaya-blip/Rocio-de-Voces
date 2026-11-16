import type { CSSProperties, ReactNode } from "react";

export type GloboKey = "trabajo" | "bienvenida";
export type Globo = { key: GloboKey; text: string[] };

/** What her work joins: three people linked to one another, in the stroke of her five trades. */
const UNION = [
  "M12 3a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5z",
  "M5 16a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5z",
  "M19 16a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5z",
  "M10.7 7.7L6.3 16.3M13.3 7.7l4.4 8.6M7.5 18.5h9",
];

/** Her world: the Earth in its own colours, turned to the Americas. */
const TIERRA = [
  // North America
  "M3.4 7.2C5 4.6 8.4 3 11.6 3.6c1.3.4 1.2 1.9-.2 2.3 1.7.5 2.5 2 1.3 3.2-1 .9-2 .5-2.6 1.5-.5.9.7 1.3 1.2 2.2l-1.4-.4C8.6 11.8 7.8 10.5 6.4 10 4.7 9.4 2.8 9 3.4 7.2z",
  // South America
  "M10.8 13c1.5-.7 3.7-.1 5 1.2 1 1.1.5 2.6-.4 3.7-.9 1.2-1.3 2.7-2.2 3.9-.7.7-1.4-.1-1.4-1.2 0-1.7-1.3-3.1-1.7-4.6-.3-1.2-.2-2.5.7-3z",
  // Europe and Africa, coming round the edge
  "M17.6 4.6c1.9.5 3.6 1.9 4.6 3.7-1.3.2-2.2 1.6-1.5 2.9.6 1.1 1.9 1 2.3 2.3v3.5c-1.7.4-3.3-.5-3.8-2.1-.4-1.3.4-2.4-.3-3.6-.6-1-1.9-1-2.3-2.2-.5-1.5-.3-3.3 1-4.5z",
];

/**
 * Her presentation, in two pieces that come out of her photo: what she says, as two white speech
 * balloons, each with its pictogram on a round badge at the corner. They arrive one after the
 * other when the photo comes into view and lift under the pointer; the choreography is all CSS.
 */
export function Carta({ globos, children }: { globos: Globo[]; children: ReactNode }) {
  return (
    <div className="soy-carta">
      {children}
      {globos.length > 0 && (
        <div className="carta-globos">
          {globos.map((g, i) => (
            <div key={g.key} className={`globo globo--${g.key}`} style={{ "--i": i } as CSSProperties}>
              <span className="globo-icono" aria-hidden="true">
                {g.key === "trabajo" ? (
                  <svg viewBox="0 0 24 24" focusable="false">
                    {UNION.map((d) => (
                      <path key={d} d={d} pathLength={1} />
                    ))}
                  </svg>
                ) : (
                  <svg className="tierra" viewBox="0 0 24 24" focusable="false">
                    <clipPath id="tierra-disco">
                      <circle cx="12" cy="12" r="11" />
                    </clipPath>
                    <circle className="tierra-mar" cx="12" cy="12" r="11" />
                    <g className="tierra-suelo" clipPath="url(#tierra-disco)">
                      {TIERRA.map((d) => (
                        <path key={d} d={d} />
                      ))}
                    </g>
                    <circle className="tierra-borde" cx="12" cy="12" r="11" />
                  </svg>
                )}
              </span>
              {g.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
