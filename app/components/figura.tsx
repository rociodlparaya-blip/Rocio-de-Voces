/**
 * Flat figures in loud colours, taken from her trade: sound waves for the voice, a speech bubble for
 * the interview, a burst for being on air, a sun, a circle and a half circle. They sit beside or
 * behind real content (a photo, a chapter's line, the contact band), never over words, and are
 * purely decorative (aria-hidden). Their colours live in the --fig-* tokens in globals.css.
 */

export type Forma = "ondas" | "burbuja" | "estallido" | "sol" | "circulo" | "medio";
export type ColorFigura = "rosa" | "lima" | "menta" | "sol" | "celeste";

/** Points of a burst: `n` spikes alternating between the outer and inner radius. */
function puntas(n: number, outer: number, inner: number) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const ESTALLIDO = puntas(12, 50, 34);

/** Twelve straight rays around the sun's face, as thin triangles. */
const RAYOS = Array.from({ length: 12 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 12;
  const w = 0.13;
  const p = (r: number, d: number) => `${(50 + r * Math.cos(a + d)).toFixed(2)},${(50 + r * Math.sin(a + d)).toFixed(2)}`;
  return `${p(27, -w)} ${p(50, 0)} ${p(27, w)}`;
});

function Forma({ forma }: { forma: Forma }) {
  switch (forma) {
    case "circulo":
      return <circle cx="50" cy="50" r="50" />;
    case "medio":
      return <path d="M0 100 A50 50 0 0 1 100 100 Z" transform="translate(0 -50)" />;
    case "estallido":
      return <polygon points={ESTALLIDO} />;
    case "sol":
      return (
        <>
          <circle cx="50" cy="50" r="22" />
          {RAYOS.map((r) => (
            <polygon key={r} points={r} />
          ))}
        </>
      );
    case "burbuja":
      return <path d="M50 4 C76 4 96 21 96 43 C96 65 76 82 50 82 C45 82 40 81 36 80 L14 96 L20 74 C10 66 4 55 4 43 C4 21 24 4 50 4 Z" />;
    case "ondas":
      return (
        <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="square">
          <circle cx="22" cy="50" r="9" fill="currentColor" stroke="none" />
          <path d="M37.4 31.6 A24 24 0 0 1 37.4 68.4" />
          <path d="M49 17.8 A42 42 0 0 1 49 82.2" />
          <path d="M60.6 4 A60 60 0 0 1 60.6 96" />
        </g>
      );
  }
}

export function Figura({ forma, color, className }: { forma: Forma; color: ColorFigura; className?: string }) {
  return (
    <svg
      className={["figura", `figura--${forma}`, className].filter(Boolean).join(" ")}
      viewBox={forma === "medio" ? "0 0 100 50" : "0 0 100 100"}
      style={{ color: `var(--fig-${color})` }}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <Forma forma={forma} />
    </svg>
  );
}
