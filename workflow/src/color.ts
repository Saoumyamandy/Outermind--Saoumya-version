export type RGB = [number, number, number];
export const hexToRgb = (h: string): RGB => { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const rgbToHex = (c: RGB) => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export function toLab([r, g, b]: RGB): [number, number, number] {
  const f = (c: number) => { c /= 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92; };
  const R = f(r), G = f(g), B = f(b);
  const g3 = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = g3((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047), y = g3(R * 0.2126 + G * 0.7152 + B * 0.0722), z = g3((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
export const deltaE = (a: string, b: string) => { const A = toLab(hexToRgb(a)), B = toLab(hexToRgb(b)); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
export function paletteDistance(a: string[], b: string[]) {
  if (!a.length || !b.length) return 100;
  const one = (x: string[], y: string[]) => x.reduce((s, c) => s + Math.min(...y.map(d => deltaE(c, d))), 0) / x.length;
  return (one(a, b) + one(b, a)) / 2;
}

const cache = new Map<string, Promise<HTMLImageElement>>();
export function loadImage(src: string) {
  if (!cache.has(src)) cache.set(src, new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => { cache.delete(src); rej(new Error('Image could not be read')); }; i.src = src; }));
  return cache.get(src)!;
}

export function samplePixels(img: HTMLImageElement, r = { x: 0, y: 0, w: 1, h: 1 }, cw = 64, chIn?: number) {
  const ch = chIn ?? Math.max(4, Math.round(cw * r.h * img.naturalHeight / (r.w * img.naturalWidth)));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const x = c.getContext('2d', { willReadFrequently: true })!;
  x.drawImage(img, r.x * img.naturalWidth, r.y * img.naturalHeight, r.w * img.naturalWidth, r.h * img.naturalHeight, 0, 0, cw, ch);
  const d = x.getImageData(0, 0, cw, ch).data; const px: RGB[] = [];
  for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);
  return { px, w: cw, h: ch };
}

export function kmeans(px: RGB[], k = 5, iters = 10): string[] {
  if (!px.length) return [];
  const step = Math.max(1, Math.floor(px.length / k));
  let cents: RGB[] = Array.from({ length: k }, (_, i) => px[Math.min(px.length - 1, i * step)]);
  let assign: number[] = [];
  for (let it = 0; it < iters; it++) {
    assign = px.map(p => { let bi = 0, bd = Infinity; cents.forEach((c, i) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; });
    const sums = cents.map(() => [0, 0, 0, 0]);
    px.forEach((p, i) => { const s = sums[assign[i]]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; });
    cents = sums.map((s, i) => (s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : cents[i]) as RGB);
  }
  const counts = cents.map((_, i) => assign.filter(a => a === i).length);
  const merged: { hex: string; share: number }[] = [];
  cents.map((c, i) => ({ hex: rgbToHex(c), share: counts[i] / px.length })).sort((a, b) => b.share - a.share)
    .forEach(c => { if (c.share < 0.02) return; const near = merged.find(m => deltaE(m.hex, c.hex) < 9); if (near) near.share += c.share; else merged.push(c); });
  return merged.map(c => c.hex);
}
