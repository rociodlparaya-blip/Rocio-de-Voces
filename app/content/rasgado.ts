/**
 * The torn corner of the cover. The photo is treated as a magazine cover whose top-left corner was
 * torn off by hand: the tear wanders the way paper gives, in uneven runs with little tongues and
 * bites, and along it a band of the paper's white core shows, uneven in width.
 *
 * Shapes are CSS polygons: the tear's course is laid out in percentages of the photo box, so it
 * follows the screen, while the raggedness is added in pixels, so it keeps the scale of real paper
 * fibres. Fixed seeds keep the same tear on every render.
 */

type Pt = { x: number; y: number }; // percentages of the box
type Torn = { photo: string; fringe: string };

function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth noise in [-1, 1]: `knots` random values eased into each other across n samples. */
function noise(n: number, knots: number, seed: number) {
  const rnd = random(seed);
  const k = Array.from({ length: knots }, () => rnd() * 2 - 1);
  return Array.from({ length: n }, (_, i) => {
    const u = (i / (n - 1)) * (knots - 1);
    const j = Math.min(knots - 2, Math.floor(u));
    const f = u - j;
    const e = f * f * (3 - 2 * f);
    return k[j] * (1 - e) + k[j + 1] * e;
  });
}

/** Catmull-Rom through the course, sampled evenly per segment. */
function course(pts: Pt[], perSegment: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < perSegment; s++) {
      const t = s / perSegment, t2 = t * t, t3 = t2 * t;
      const c = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push({ x: c(p0.x, p1.x, p2.x, p3.x), y: c(p0.y, p1.y, p2.y, p3.y) });
    }
  }
  out.push(pts.at(-1)!);
  return out;
}

const r1 = (v: number) => Math.round(v * 10) / 10;
const at = (p: Pt, dx: number, dy: number) => `calc(${r1(p.x)}% + ${r1(dx)}px) calc(${r1(p.y)}% + ${r1(dy)}px)`;

/**
 * Builds the tear along a hand-laid course. Offsets go along the normal on the torn-off side (to the
 * left of the direction of travel); `aspect` is the box's rough width over height, so the normal is
 * worked out in pixels rather than in stretched percentages.
 */
function tear(pts: Pt[], closing: string[], seed: number, aspect: number): Torn {
  const line = course(pts, 9);
  const n = line.length;
  const sway = noise(n, Math.round(n / 5), seed); // mid-scale wander, ±6px
  const fibre = noise(n, Math.round(n / 1.5), seed + 1); // short fibres, ±2px
  const band = noise(n, Math.round(n / 7), seed + 2); // the white core's width
  const tuft = noise(n, n, seed + 3); // ragged outer edge of the core
  const photo: string[] = [];
  const fringe: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)];
    const tx = (b.x - a.x) * aspect, ty = b.y - a.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = ty / len, ny = -tx / len;
    const e = sway[i] * 6 + fibre[i] * 2;
    const w = Math.max(1.5, 6 + band[i] * 5.5) + tuft[i] * 1.6;
    photo.push(at(line[i], nx * e, ny * e));
    fringe.push(at(line[i], nx * (e + w), ny * (e + w)));
  }
  return {
    photo: `polygon(${[...photo, ...closing].join(", ")})`,
    fringe: `polygon(${[...fringe, ...closing].join(", ")})`,
  };
}

/** Wide screens: the top-left corner torn off, from the left edge round to the top edge. */
export const rasgadoEsquina = tear(
  [
    { x: -1, y: 73 },
    { x: 4.5, y: 70.5 },
    { x: 8.5, y: 74 },
    { x: 13.5, y: 69.5 },
    { x: 19, y: 68 },
    { x: 22.5, y: 62 },
    { x: 27.5, y: 61 },
    { x: 33.5, y: 56 },
    { x: 34.5, y: 51 },
    { x: 38, y: 47 },
    { x: 41, y: 41 },
    { x: 38.5, y: 35 },
    { x: 42.5, y: 30.5 },
    { x: 45, y: 24 },
    { x: 43.5, y: 18 },
    { x: 47, y: 12 },
    { x: 46, y: 5.5 },
    { x: 48.5, y: -1 },
  ],
  ["100% -2%", "102% -2%", "102% 102%", "-2% 102%"],
  20261106,
  1.7,
);

/** Phones and upright screens: the whole top edge torn, under the brand. */
export const rasgadoBorde = tear(
  [
    { x: -1, y: 3.6 },
    { x: 8, y: 2.2 },
    { x: 15, y: 4.8 },
    { x: 24, y: 3.6 },
    { x: 31, y: 1.4 },
    { x: 40, y: 2.8 },
    { x: 52, y: 5.2 },
    { x: 60, y: 3.1 },
    { x: 68, y: 1.2 },
    { x: 77, y: 2.6 },
    { x: 86, y: 4.6 },
    { x: 94, y: 2.1 },
    { x: 101, y: 3 },
  ],
  ["102% 102%", "-2% 102%"],
  20261107,
  0.8,
);
