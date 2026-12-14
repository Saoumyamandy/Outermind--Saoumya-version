// Renderer A: p5.brush paints a reference as watercolour, using only the locked palette.
// The reference is reduced to colour regions (nearest palette colour per cell), each region is traced
// with d3-contour, and p5.brush fills the shapes light to dark with bleed and paper texture.
// Same reference + same settings + same seed = the same picture.
import * as brush from 'p5.brush/standalone';
import { contours } from 'd3-contour';
import { deltaE, hexToRgb, kmeans, loadImage, rgbToHex, samplePixels, toLab, type RGB } from './color.ts';

export interface BrushParams { detail: number; transparency: number; softness: number; seed: number; lines?: boolean }
export const PAPER = '#f6f1e7';
const W = 340;

let canvas: HTMLCanvasElement | null = null;
let size: [number, number] = [0, 0];
let broken = false;

function ensureCanvas(w: number, h: number) {
  if (broken) return null;
  if (canvas && size[0] === w && size[1] === h) return canvas;
  try {
    if (!document.createElement('canvas').getContext('webgl2')) throw new Error('WebGL2 is off');
    canvas?.remove();
    canvas = brush.createCanvas(w, h, { parent: null, id: 'om-brush-' + w + 'x' + h }) as HTMLCanvasElement;
    brush.scaleBrushes(1.2);
    size = [w, h];
    return canvas;
  } catch { broken = true; return null; }
}
export const painterReady = () => !broken;

/** Paints one reference. Returns a JPEG data URL. */
export async function paintReference(src: string, palette: string[], p: BrushParams, salt: string): Promise<string> {
  const img = await loadImage(src);
  // One canvas size for every output (4:5), the reference cropped to fill it.
  const w = W, h = Math.round(W * 1.25);
  const want = h / w, has = img.naturalHeight / img.naturalWidth;
  const region = has > want ? { x: 0, y: (1 - want / has) / 2, w: 1, h: want / has } : { x: (1 - has / want) / 2, y: 0, w: has / want, h: 1 };
  const gx = 72, gy = Math.round(gx * h / w);
  const { px } = samplePixels(img, region, gx, gy);
  const pal = palette.slice(0, 6);
  const labs = pal.map(c => toLab(hexToRgb(c)));
  const paperLab = toLab(hexToRgb(PAPER));
  // Nearest palette colour per cell; very light cells stay paper.
  const index = px.map(c => {
    const L = toLab(c);
    const dPaper = Math.hypot(L[0] - paperLab[0], L[1] - paperLab[1], L[2] - paperLab[2]);
    let bi = -1, bd = dPaper * 1.15;
    labs.forEach((l, i) => { const d = Math.hypot(L[0] - l[0], L[1] - l[1], L[2] - l[2]); if (d < bd) { bd = d; bi = i; } });
    return bi;
  });
  const seed = p.seed + [...salt].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) >>> 0, 7) % 100000;
  const cv = ensureCanvas(w, h);
  if (!cv) return fallbackPaint(index, gx, gy, pal, w, h, seed);

  brush.clear(PAPER);
  brush.seed(seed); brush.noiseSeed(seed);
  brush.push();
  brush.translate(-w / 2, -h / 2);
  brush.noStroke();
  const op = Math.round(255 * (1 - p.transparency / 100 * 0.55));
  const bleed = 0.04 + p.softness / 100 * 0.3;
  const tex = 0.15 + p.detail / 100 * 0.75;
  const smooth = (grid: number[]) => grid.map((_, i) => { const x = i % gx, y = Math.floor(i / gx); let s = 0, n = 0;
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < gx && Y < gy) { s += grid[Y * gx + X]; n++; } } return s / n; });
  // Light colours first, dark ones last, like layering washes.
  const order = pal.map((c, i) => ({ c, i, L: toLab(hexToRgb(c))[0] })).sort((a, b) => b.L - a.L);
  const rings: { c: string; L: number; pts: number[][] }[] = [];
  for (const { c, i, L } of order) {
    const raw: number[] = index.map(v => (v === i ? 1 : 0));
    const mask = p.softness > 40 ? smooth(raw) : raw;
    if (raw.reduce((s, v) => s + v, 0) < 4) continue;
    const [shape] = contours().size([gx, gy]).thresholds([0.5])(mask);
    for (const poly of shape.coordinates) {
      const ring = poly[0];
      if (!ring || ring.length < 8) continue;
      const pts = ring.filter((_, k) => k % 2 === 0).map(([x, y]) => [x / gx * w, y / gy * h]);
      brush.fill(c, op); brush.fillBleed(bleed, 'out'); brush.fillTexture(tex, 0.35);
      brush.polygon(pts);
      rings.push({ c, L, pts });
    }
  }
  // A light pencil line around the darkest shapes keeps the subject readable.
  if (p.lines !== false) {
    const darkest = Math.min(...rings.map(r => r.L));
    brush.noFill();
    for (const r of rings) if (r.L < darkest + 18 && r.pts.length > 10) { brush.set('HB', r.c, 0.7); brush.polygon(r.pts); }
    brush.noStroke();
  }
  brush.pop();
  brush.render();
  return cv.toDataURL('image/jpeg', 0.8);
}

function fallbackPaint(index: number[], gx: number, gy: number, pal: string[], w: number, h: number, seed: number) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d')!;
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  x.fillStyle = PAPER; x.fillRect(0, 0, w, h);
  index.forEach((v, k) => { if (v < 0) return; x.globalAlpha = 0.55 + r() * 0.2; x.fillStyle = pal[v]; x.fillRect((k % gx) / gx * w - 2, Math.floor(k / gx) / gy * h - 2, w / gx + 4, h / gy + 4); });
  return c.toDataURL('image/jpeg', 0.8);
}

/** Pulls an image's colours toward the nearest locked colour. Used to fix drift once. */
export async function snapToPalette(url: string, palette: string[], strength = 0.75): Promise<string> {
  const img = await loadImage(url);
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(img, 0, 0);
  const data = x.getImageData(0, 0, c.width, c.height); const d = data.data;
  const pal = [...palette, PAPER].map(hexToRgb); const labs = pal.map(toLab);
  const memo = new Map<number, RGB>();
  for (let i = 0; i < d.length; i += 4) {
    const key = ((d[i] >> 3) << 10) | ((d[i + 1] >> 3) << 5) | (d[i + 2] >> 3);
    let t = memo.get(key);
    if (!t) { const L = toLab([d[i], d[i + 1], d[i + 2]]); let bi = 0, bd = Infinity; labs.forEach((l, k) => { const dd = (L[0] - l[0]) ** 2 + (L[1] - l[1]) ** 2 + (L[2] - l[2]) ** 2; if (dd < bd) { bd = dd; bi = k; } }); t = pal[bi]; memo.set(key, t); }
    d[i] += (t[0] - d[i]) * strength; d[i + 1] += (t[1] - d[i + 1]) * strength; d[i + 2] += (t[2] - d[i + 2]) * strength;
  }
  x.putImageData(data, 0, 0);
  return c.toDataURL('image/jpeg', 0.82);
}

/** Mean ink colour of an output and its main colours, ignoring the paper. */
export async function inkOf(url: string): Promise<{ palette: string[]; ab: [number, number] }> {
  const img = await loadImage(url);
  const { px } = samplePixels(img, { x: 0.05, y: 0.05, w: 0.9, h: 0.9 }, 56);
  const ink = px.filter(p => deltaE(rgbToHex(p), PAPER) > 8);
  const use = ink.length > 20 ? ink : px;
  const mean = use.reduce((s, p) => [s[0] + p[0] / use.length, s[1] + p[1] / use.length, s[2] + p[2] / use.length], [0, 0, 0]) as RGB;
  const L = toLab(mean);
  return { palette: kmeans(use, 3), ab: [L[1], L[2]] };
}
