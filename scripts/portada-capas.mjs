// Cuts the cover photo into two depth layers and the outline of her figure.
//
//   node scripts/portada-capas.mjs <photo.jpg> <cut-out.webp> <sanity-asset-ref>
//
// <photo.jpg>      the cover as uploaded to Sanity (the original from the CDN, unedited).
// <cut-out.webp>   an existing person cut-out of that same photo, any size, same framing,
//                  with its matte in the alpha channel (public/media/rocio-escenario-figura.webp,
//                  whose baked #fffcf5 die-cut edge this script removes).
// <asset-ref>      the Sanity asset id of the cover, so the site only layers the photo it was cut from.
//
// Writes public/media/portada/{fondo,figura}.webp with provenance sidecars and
// app/content/portada-capas.ts. Colour pixels are never changed: the figure carries the photo's
// own pixels under a matte, and the background plate fills her area from its rim inward
// with the surrounding photo's own colours (no generative model).

import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const sharp = createRequire(import.meta.url)("sharp");
const [photoPath, cutPath, assetRef] = process.argv.slice(2);
if (!photoPath || !cutPath || !assetRef) {
  console.error("usage: node scripts/portada-capas.mjs <photo.jpg> <cut-out.webp> <sanity-asset-ref>");
  process.exit(1);
}

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public/media/portada");
const PAPER = [255, 252, 245];

/* ---------- 1. The true matte, at the cut-out's own size ---------- */

const cut = await sharp(cutPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: cw, height: ch } = cut.info;
const photoSmall = await sharp(photoPath).resize(cw, ch).removeAlpha().raw().toBuffer();
const photo = await sharp(photoPath).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = photo.info;

/** Chessboard distance from the outside of a binary mask; the bottom edge counts as inside (she leaves the frame). */
function insideDistance(bin, w, h) {
  const d = new Int32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = bin[i] ? 1e6 : 0;
  const at = (x, y) => (x < 0 || x >= w || y < 0 ? 0 : y >= h ? 1e6 : d[y * w + x]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (d[i]) d[i] = Math.min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1, at(x + 1, y - 1) + 1);
    }
  for (let y = h - 1; y >= 0; y--)
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (d[i]) d[i] = Math.min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1, at(x - 1, y + 1) + 1);
    }
  return d;
}

const covered = new Uint8Array(cw * ch);
for (let i = 0; i < cw * ch; i++) covered[i] = cut.data[i * 4 + 3] > 127 ? 1 : 0;
const depth = insideDistance(covered, cw, ch);

// The baked edge is ~5px of paper; her own pixels start where the cut-out matches the photo again.
const matteSmall = Buffer.alloc(cw * ch);
for (let i = 0; i < cw * ch; i++) {
  const k = depth[i];
  if (k >= 8) matteSmall[i] = 255;
  else if (k >= 5) {
    const r = cut.data[i * 4], g = cut.data[i * 4 + 1], b = cut.data[i * 4 + 2];
    const paper = Math.abs(r - PAPER[0]) + Math.abs(g - PAPER[1]) + Math.abs(b - PAPER[2]) < 40;
    const same = Math.abs(r - photoSmall[i * 3]) + Math.abs(g - photoSmall[i * 3 + 1]) + Math.abs(b - photoSmall[i * 3 + 2]) < 45;
    matteSmall[i] = same && !paper ? 255 : 0;
  }
}

// Keep the largest connected figure only.
function largestComponent(bin, w, h) {
  const label = new Int32Array(w * h).fill(-1);
  let best = -1, bestSize = 0, id = 0;
  const stack = [];
  for (let s = 0; s < w * h; s++) {
    if (!bin[s] || label[s] !== -1) continue;
    let size = 0;
    stack.push(s);
    label[s] = id;
    while (stack.length) {
      const i = stack.pop();
      size++;
      const x = i % w, y = (i / w) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx, Y = y + dy;
        if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const j = Y * w + X;
        if (bin[j] && label[j] === -1) {
          label[j] = id;
          stack.push(j);
        }
      }
    }
    if (size > bestSize) [best, bestSize] = [id, size];
    id++;
  }
  const out = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) out[i] = label[i] === best ? 1 : 0;
  return out;
}

// Keep what belongs to the old cut-out's main figure: her, and small pieces such as the headset
// mic in front of her mouth that lose their thin link once the baked edge is gone.
const figureArea = largestComponent(covered, cw, ch);
for (let i = 0; i < cw * ch; i++) if (!figureArea[i]) matteSmall[i] = 0;

// Full-size matte: the binary cut softened before and after a smooth upscale, so the hair edge
// antialiases like a lens edge instead of stepping.
const matteSoftSmall = await sharp(matteSmall, { raw: { width: cw, height: ch, channels: 1 } })
  .blur(0.7)
  .extractChannel(0)
  .raw()
  .toBuffer();
const coarse = await sharp(matteSoftSmall, { raw: { width: cw, height: ch, channels: 1 } })
  .resize(W, H, { kernel: "cubic" })
  .blur(0.8)
  .extractChannel(0)
  .raw()
  .toBuffer();

/** Mean over a (2r+1)² window, from an integral image. */
function boxMean(src, w, h, r) {
  const sum = new Float64Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) {
      row += src[y * w + x];
      sum[(y + 1) * (w + 1) + x + 1] = sum[y * (w + 1) + x + 1] + row;
    }
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - r), x1 = Math.min(w, x + r + 1);
      const s = sum[y1 * (w + 1) + x1] - sum[y0 * (w + 1) + x1] - sum[y1 * (w + 1) + x0] + sum[y0 * (w + 1) + x0];
      out[y * w + x] = s / ((y1 - y0) * (x1 - x0));
    }
  }
  return out;
}

// Guided filter (He et al.): the upscaled matte is re-fitted to the full-size photo's own edges,
// so her outline follows real hair and skin edges instead of the cut-out's 733px steps.
function guided(guide, p, w, h, r, eps) {
  const n = w * h;
  const ii = new Float32Array(n), ip = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    ii[i] = guide[i] * guide[i];
    ip[i] = guide[i] * p[i];
  }
  const mI = boxMean(guide, w, h, r), mP = boxMean(p, w, h, r), mII = boxMean(ii, w, h, r), mIP = boxMean(ip, w, h, r);
  const a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const v = mII[i] - mI[i] * mI[i];
    a[i] = (mIP[i] - mI[i] * mP[i]) / (v + eps);
    b[i] = mP[i] - a[i] * mI[i];
  }
  const mA = boxMean(a, w, h, r), mB = boxMean(b, w, h, r);
  const q = new Float32Array(n);
  for (let i = 0; i < n; i++) q[i] = Math.min(1, Math.max(0, mA[i] * guide[i] + mB[i]));
  return q;
}

const gray = new Float32Array(W * H);
const prior = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) {
  gray[i] = (0.2126 * photo.data[i * 3] + 0.7152 * photo.data[i * 3 + 1] + 0.0722 * photo.data[i * 3 + 2]) / 255;
  prior[i] = coarse[i] / 255;
}
const fitted = guided(gray, prior, W, H, 5, 0.0004);
// The refit only moves the edge band: well inside she stays opaque, well outside stays clear.
const matte = Buffer.alloc(W * H);
for (let i = 0; i < W * H; i++) {
  const c = prior[i];
  const v = c > 0.97 ? Math.max(c, fitted[i]) : c < 0.03 ? Math.min(c, fitted[i]) : fitted[i];
  matte[i] = Math.round(v * 255);
}

// Pieces the person matte missed, keyed against the light-blue screen behind them, per cover.
// Boxes are in the photo's pixels. A pixel is background when it is bright and bluer than red.
const KEYED = {
  "image-7f7127dcb739263b03ca79ec25094bc8e43f22d9-1365x2048-jpg": [{ x: 648, y: 752, w: 40, h: 40, piece: "headset mic" }],
};
const key = Buffer.alloc(W * H);
for (const box of KEYED[assetRef] ?? []) {
  for (let y = box.y; y < box.y + box.h; y++)
    for (let x = box.x; x < box.x + box.w; x++) {
      const i = y * W + x;
      const r = photo.data[i * 3], g = photo.data[i * 3 + 1], b = photo.data[i * 3 + 2];
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      // 0 on clear screen, 1 on the mic; a soft ramp between for antialiased edges
      const screen = Math.min(1, Math.max(0, (b - r - 4) / 12)) * Math.min(1, Math.max(0, (lum - 110) / 30));
      key[i] = Math.round((1 - screen) * 255);
    }
}
const keySoft = await sharp(key, { raw: { width: W, height: H, channels: 1 } }).blur(0.6).extractChannel(0).raw().toBuffer();
const body = Buffer.from(matte); // her outline follows the person matte only
for (let i = 0; i < W * H; i++) matte[i] = Math.max(matte[i], keySoft[i]);

/* ---------- 2. The figure: her own pixels under the matte ---------- */

const figure = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  figure[i * 4] = photo.data[i * 3];
  figure[i * 4 + 1] = photo.data[i * 3 + 1];
  figure[i * 4 + 2] = photo.data[i * 3 + 2];
  figure[i * 4 + 3] = matte[i];
}

/* ---------- 3. The background plate: her area filled from its surroundings ---------- */

// Fill her and her hair fringe: the old cut-out's area minus most of its baked edge, which leaves
// a ring of about 4px (cut-out scale) beyond her matte. A wider ring would show as a halo at rest.
const holeSmall = Buffer.alloc(cw * ch);
for (let i = 0; i < cw * ch; i++) holeSmall[i] = depth[i] >= 3 ? 255 : 0;
const hole = await sharp(holeSmall, { raw: { width: cw, height: ch, channels: 1 } })
  .resize(W, H, { kernel: "cubic" })
  .blur(2)
  .extractChannel(0)
  .raw()
  .toBuffer();

/**
 * Onion-peel fill: the hole is closed from its rim inward, each new ring taking the average of its
 * already-known neighbours. What a parallax shift reveals beside her edge is therefore the colour
 * of the background right next to that edge.
 */
function onionFill(rgb, unknown, w, h) {
  const c = Float32Array.from(rgb);
  const todo = Uint8Array.from(unknown);
  let front = [];
  const isRim = (i) => {
    const x = i % w, y = (i / w) | 0;
    return (x > 0 && !todo[i - 1]) || (x < w - 1 && !todo[i + 1]) || (y > 0 && !todo[i - w]) || (y < h - 1 && !todo[i + w]);
  };
  for (let i = 0; i < w * h; i++) if (todo[i] && isRim(i)) front.push(i);
  const queued = new Uint8Array(w * h);
  for (const i of front) queued[i] = 1;
  while (front.length) {
    const next = [];
    const values = new Float32Array(front.length * 3);
    front.forEach((i, n) => {
      const x = i % w, y = (i / w) | 0;
      let r = 0, g = 0, b = 0, k = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const X = x + dx, Y = y + dy;
          if ((!dx && !dy) || X < 0 || Y < 0 || X >= w || Y >= h) continue;
          const j = Y * w + X;
          if (todo[j]) continue;
          r += c[j * 3];
          g += c[j * 3 + 1];
          b += c[j * 3 + 2];
          k++;
        }
      values[n * 3] = r / k;
      values[n * 3 + 1] = g / k;
      values[n * 3 + 2] = b / k;
    });
    front.forEach((i, n) => {
      c[i * 3] = values[n * 3];
      c[i * 3 + 1] = values[n * 3 + 1];
      c[i * 3 + 2] = values[n * 3 + 2];
      todo[i] = 0;
    });
    for (const i of front) {
      const x = i % w, y = (i / w) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]) {
        if (j >= 0 && todo[j] && !queued[j]) {
          queued[j] = 1;
          next.push(j);
        }
      }
    }
    front = next;
  }
  return c;
}

const unknown = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) unknown[i] = hole[i] >= 96 ? 1 : 0;
const filled = onionFill(photo.data, unknown, W, H);
const filledBuf = Buffer.alloc(W * H * 3);
for (let i = 0; i < W * H * 3; i++) filledBuf[i] = Math.max(0, Math.min(255, Math.round(filled[i])));
// The peel leaves radial streaks; a light blur turns them into out-of-focus background.
const soft = await sharp(filledBuf, { raw: { width: W, height: H, channels: 3 } }).blur(4).raw().toBuffer();
const plate = Buffer.alloc(W * H * 3);
for (let i = 0; i < W * H; i++) {
  const a = hole[i] / 255;
  for (let c = 0; c < 3; c++) plate[i * 3 + c] = Math.round(photo.data[i * 3 + c] * (1 - a) + soft[i * 3 + c] * a);
}

/* ---------- 4. Her outline, as two strokes from the crown down each side ---------- */

const bin = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) bin[i] = body[i] >= 128 ? 1 : 0;
const core = largestComponent(bin, W, H);

// The matte sits a few px inside her real edge where skin meets the light screen, and the stroke is
// centred on the path, so grow the shape by a disc first: the line's inner edge then rests on her
// edge instead of crossing her profile.
const OUTSET = 4;
const solid = Uint8Array.from(core);
{
  const disc = [];
  for (let dy = -OUTSET; dy <= OUTSET; dy++)
    for (let dx = -OUTSET; dx <= OUTSET; dx++) if (dx * dx + dy * dy <= OUTSET * OUTSET) disc.push([dx, dy]);
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (!core[i] || (core[i - 1] && core[i + 1] && core[i - W] && core[i + W])) continue;
      for (const [dx, dy] of disc) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < W && ny < H) solid[ny * W + nx] = 1;
      }
    }
}

// Moore-neighbour tracing of the outer boundary, clockwise from the top-most pixel.
function trace(mask, w, h) {
  let start = -1;
  for (let i = 0; i < w * h && start < 0; i++) if (mask[i]) start = i;
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && mask[y * w + x] === 1;
  const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const pts = [];
  let x = start % w, y = (start / w) | 0, back = 4; // came from the left
  const sx = x, sy = y;
  for (let n = 0; n < w * h * 4; n++) {
    pts.push([x, y]);
    let found = false;
    for (let t = 1; t <= 8; t++) {
      const d = (back + t) % 8;
      const nx = x + dirs[d][0], ny = y + dirs[d][1];
      if (on(nx, ny)) {
        back = (d + 4) % 8;
        x = nx;
        y = ny;
        found = true;
        break;
      }
    }
    if (!found || (x === sx && y === sy && pts.length > 2)) break;
  }
  return pts;
}

let loop = trace(solid, W, H);
// Open the loop where she leaves the frame: drop the run along the bottom edge.
const bottom = H - 3;
const firstOff = loop.findIndex((p) => p[1] >= bottom);
loop = [...loop.slice(firstOff), ...loop.slice(0, firstOff)];
const onEdge = loop.map((p) => p[1] >= bottom);
let a0 = onEdge.indexOf(false), a1 = onEdge.lastIndexOf(false);
const open = loop.slice(a0, a1 + 1);

// Smooth the pixel staircase, then simplify.
function smooth(pts, r) {
  return pts.map((_, i) => {
    let sx = 0, sy = 0, n = 0;
    for (let j = Math.max(0, i - r); j <= Math.min(pts.length - 1, i + r); j++) {
      sx += pts[j][0];
      sy += pts[j][1];
      n++;
    }
    return [sx / n, sy / n];
  });
}
function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  const [ax, ay] = pts[0], [bx, by] = pts.at(-1);
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let idx = 0, max = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs((by - ay) * pts[i][0] - (bx - ax) * pts[i][1] + bx * ay - by * ax) / len;
    if (d > max) [max, idx] = [d, i];
  }
  if (max <= eps) return [pts[0], pts.at(-1)];
  return [...rdp(pts.slice(0, idx + 1), eps).slice(0, -1), ...rdp(pts.slice(idx), eps)];
}
/** Catmull-Rom through the points, written as cubic Béziers. */
function toPath(pts) {
  const f = (v) => Math.round(v * 10) / 10;
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

const line = smooth(open, 6);
let crown = 0;
for (let i = 0; i < line.length; i++) if (line[i][1] < line[crown][1]) crown = i;
// Each stroke starts at the crown and runs down to the frame's foot.
const sideA = line.slice(0, crown + 1).reverse();
const sideB = line.slice(crown);
const strokes = [sideA, sideB].map((s) => toPath(rdp(s, 0.9)));

/* ---------- write ---------- */

await mkdir(outDir, { recursive: true });
await sharp(plate, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 80, effort: 6 }).toFile(path.join(outDir, "fondo.webp"));
await sharp(figure, { raw: { width: W, height: H, channels: 4 } })
  .webp({ quality: 84, alphaQuality: 100, effort: 6 })
  .toFile(path.join(outDir, "figura.webp"));

const createdAt = new Date().toISOString();
const source = `the cover photo as stored in Sanity (${assetRef}), unedited`;
await writeFile(
  path.join(outDir, "figura.webp.json"),
  JSON.stringify(
    {
      prompt: `Origin: ${source}. Person matte taken from public/media/rocio-escenario-figura.webp (rembg u2net_human_seg ∩ isnet-general-use), its baked #fffcf5 die-cut edge removed (pixels within 8px of the edge kept only where they match the photo), pieces outside the cut-out's main figure dropped, 0.7px softening at cut-out scale, cubic upscale and 0.8px softening. Colour pixels are the photo's own. Built by scripts/portada-capas.mjs. No generative edits.`,
      createdAt,
    },
    null,
    2,
  ) + "\n",
);
await writeFile(
  path.join(outDir, "fondo.webp.json"),
  JSON.stringify(
    {
      prompt: `Origin: ${source}. Her area (the old cut-out's area less 3px of its baked edge, at cut-out scale, 2px feather) filled from its rim inward with the surrounding photo's colours (onion-peel averaging), softened inside the hole only (4px blur). Outside her area the pixels are the photo's own. Built by scripts/portada-capas.mjs. No generative edits.`,
      createdAt,
    },
    null,
    2,
  ) + "\n",
);

const ts = `// Generated by scripts/portada-capas.mjs. Do not edit by hand: rerun the script for a new cover.

/**
 * The cover split into depth layers. They exist for one photo only: the Sanity asset below.
 * When Rocío uploads a different cover, the home falls back to the still photo until it is cut again.
 */
export const portadaCapas = {
  asset: ${JSON.stringify(assetRef)},
  width: ${W},
  height: ${H},
  fondo: "/media/portada/fondo.webp",
  figura: "/media/portada/figura.webp",
} as const;

/** Her outline from the crown down each side, in the photo's pixel space. Server-rendered only. */
export const portadaContorno: readonly string[] = ${JSON.stringify(strokes)};
`;
await writeFile(path.join(root, "app/content/portada-capas.ts"), ts);
console.log(`layers ${W}x${H}; outline ${strokes.map((s) => s.length).join(" + ")} chars`);
