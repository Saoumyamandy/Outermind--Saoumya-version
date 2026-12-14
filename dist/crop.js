'use strict';
// Smart crop: mark the part of a save that matters, give it a role, and read its real colours.
// A crop is stored as a part of the reference: {kind: role, note, region: {x,y,w,h} (0..1), palette: [hex]}.

const cropRoles = ['Colour', 'Texture', 'Shape', 'Type', 'Layout', 'Mood'];

// ---------- colour ----------

const hexToRgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgbToHex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
function toLab([r, g, b]) {
  const f = c => { c /= 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92; };
  const R = f(r), G = f(g), B = f(b);
  const g3 = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = g3((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047), y = g3(R * 0.2126 + G * 0.7152 + B * 0.0722), z = g3((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const deltaE = (a, b) => { const A = toLab(hexToRgb(a)), B = toLab(hexToRgb(b)); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
function paletteDistance(a, b) {
  if (!a?.length || !b?.length) return 100;
  const one = (x, y) => x.reduce((s, c) => s + Math.min(...y.map(d => deltaE(c, d))), 0) / x.length;
  return (one(a, b) + one(b, a)) / 2;
}

/** Same-origin URL for a saved image, so its pixels can be read. */
function pixelSrc(ref) {
  const src = ref.photo || '';
  if (/^https?:/i.test(src) || src.startsWith('/api/notion-image')) return '/api/image?src=' + encodeURIComponent(src);
  return src;
}

const imageCache = new Map();
function loadPixels(src) {
  if (!imageCache.has(src)) imageCache.set(src, new Promise((resolve, reject) => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img); img.onerror = () => { imageCache.delete(src); reject(new Error('Image could not be read')); };
    img.src = src;
  }));
  return imageCache.get(src);
}

function samplePixels(img, r = { x: 0, y: 0, w: 1, h: 1 }, size = 64) {
  const iw = img.naturalWidth, ih = img.naturalHeight;
  const cw = Math.max(4, Math.round(size * r.w)), ch = Math.max(4, Math.round(size * r.h * (ih / iw)));
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, r.x * iw, r.y * ih, r.w * iw, r.h * ih, 0, 0, cw, ch);
  const d = ctx.getImageData(0, 0, cw, ch).data, out = [];
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) out.push([d[i], d[i + 1], d[i + 2]]);
  return { px: out, w: cw, h: ch };
}

function kmeans(px, k = 5, iters = 10) {
  if (!px.length) return [];
  const step = Math.max(1, Math.floor(px.length / k));
  let cents = Array.from({ length: k }, (_, i) => px[Math.min(px.length - 1, i * step)]);
  let assign = [];
  for (let it = 0; it < iters; it++) {
    assign = px.map(p => { let bi = 0, bd = Infinity; cents.forEach((c, i) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2; if (d < bd) { bd = d; bi = i; } }); return bi; });
    const sums = cents.map(() => [0, 0, 0, 0]);
    px.forEach((p, i) => { const s = sums[assign[i]]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; });
    cents = sums.map((s, i) => s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : cents[i]);
  }
  const counts = cents.map((_, i) => assign.filter(a => a === i).length);
  const merged = [];
  cents.map((c, i) => ({ hex: rgbToHex(c), share: counts[i] / px.length })).sort((a, b) => b.share - a.share)
    .forEach(c => { if (c.share < 0.02) return; const near = merged.find(m => deltaE(m.hex, c.hex) < 9); if (near) near.share += c.share; else merged.push(c); });
  return merged.map(c => c.hex);
}

async function paletteOf(ref, region) {
  const img = await loadPixels(pixelSrc(ref));
  return kmeans(samplePixels(img, region).px, 5);
}

/** Whole-image palette, computed once and stored on the reference. */
async function ensurePalette(ref) {
  if (ref.palette?.length || !ref.photo) return ref.palette || [];
  try { ref.palette = await paletteOf(ref); save(); } catch { ref.palette = []; }
  return ref.palette;
}

/** Up to three suggested crops: the most colourful area, the most detailed area, and the whole frame. */
async function suggestCrops(ref) {
  const img = await loadPixels(pixelSrc(ref));
  const { px, w: W, h: H } = samplePixels(img, undefined, 96);
  const at = (x, y) => px[Math.min(px.length - 1, y * W + x)];
  const n = 4, cells = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    let edge = 0, sat = 0, cnt = 0;
    for (let x = Math.floor(i * W / n); x < Math.floor((i + 1) * W / n) - 1; x++) for (let y = Math.floor(j * H / n); y < Math.floor((j + 1) * H / n) - 1; y++) {
      const a = at(x, y), b = at(x + 1, y), c = at(x, y + 1);
      edge += Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1]);
      sat += Math.max(...a) - Math.min(...a); cnt++;
    }
    cells.push({ x: i / n, y: j / n, edge: edge / Math.max(cnt, 1), sat: sat / Math.max(cnt, 1) });
  }
  const best = (key, skip) => cells.filter(c => !skip || Math.abs(c.x - skip.x) + Math.abs(c.y - skip.y) > 0.3).sort((a, b) => b[key] - a[key])[0];
  const grow = c => { const x = Math.max(0, c.x - 0.1), y = Math.max(0, c.y - 0.08); return { x, y, w: Math.min(0.45, 1 - x), h: Math.min(0.4, 1 - y) }; };
  const s = best('sat'), e = best('edge', s);
  return [{ ...grow(s), role: 'Colour' }, { ...grow(e), role: 'Texture' }, { x: 0.03, y: 0.03, w: 0.94, h: 0.94, role: 'Mood' }];
}

// ---------- views ----------

let cropSuggestions = { refId: '', items: [], loading: false };
let cropDraft = null;       // {refId, region}
let cropSimilar = { key: '', items: null };

const swatches = (colors, big = false) => colors?.length ? `<span class="om-swatches ${big ? 'big' : ''}">${colors.map(c => `<i style="background:${escape(c)}" title="${escape(c)}"></i>`).join('')}</span>` : '';
const pct = v => (v * 100).toFixed(2) + '%';

/** A crop shown on its own: the region scaled to fill the box. */
function cropArt(ref, part, cls = '') {
  const r = part.region;
  const bx = r.w >= 1 ? 0 : r.x / (1 - r.w) * 100, by = r.h >= 1 ? 0 : r.y / (1 - r.h) * 100;
  return `<div class="organize-art om-crop-art ${cls}" role="img" aria-label="${escape(part.kind)} crop of ${escape(ref.title)}"
    style="background-image:url('${escape(ref.photo)}');background-size:${100 / r.w}% ${100 / r.h}%;background-position:${bx}% ${by}%"></div>`;
}

function cropEditor(ref) {
  const parts = referenceParts(ref).map((p, i) => ({ ...p, i })).filter(p => p.region);
  const sugg = cropSuggestions.refId === ref.id ? cropSuggestions.items : [];
  const box = (r, cls, label, attrs = '') => `<div class="om-crop-box ${cls}" ${attrs} style="left:${pct(r.x)};top:${pct(r.y)};width:${pct(r.w)};height:${pct(r.h)}"><span>${escape(label)}</span></div>`;
  const draft = cropDraft?.refId === ref.id ? cropDraft.region : null;
  return `<div class="om-crop-wrap">
    <div class="om-crop-stage" data-crop-stage="${escape(ref.id)}">
      <img src="${escape(ref.photo)}" alt="${escape(ref.title)}" draggable="false">
      ${parts.map(p => box(p.region, 'is-saved', p.kind)).join('')}
      ${sugg.map((s, i) => ({ s, i })).sort((a, b) => b.s.w * b.s.h - a.s.w * a.s.h).map(({ s, i }) => box(s, 'is-suggested', s.role + ' · add', `data-crop="accept" data-value="${i}" role="button" tabindex="0" aria-label="Add suggested ${s.role} crop"`)).join('')}
      ${draft ? box(draft, 'is-draft', 'New crop') : ''}
    </div>
    ${draft ? `<div class="om-crop-pick" role="group" aria-label="What is this crop for?"><span>This part is for</span>${cropRoles.map(role => `<button type="button" data-crop="save" data-value="${role}">${role}</button>`).join('')}<button type="button" data-crop="cancel">Cancel</button></div>`
      : `<div class="om-crop-bar"><span class="muted">Drag on the image to crop the part that matters.</span>
        <button type="button" data-crop="suggest" ${cropSuggestions.loading ? 'disabled' : ''}>${cropSuggestions.loading ? 'Looking…' : sugg.length ? 'Hide suggestions' : 'Suggest crops'}</button></div>`}
    <div class="om-crop-colours"><small>Colours in this save</small>${ref.palette?.length ? swatches(ref.palette, true) : '<span class="muted">Reading colours…</span>'}</div>
  </div>`;
}

function cropPartsSection(ref) {
  const parts = referenceParts(ref).map((p, i) => ({ ...p, i })).filter(p => p.region);
  if (!parts.length) return '';
  const sim = cropSimilar.key.startsWith(ref.id + ':') ? cropSimilar : null;
  return `<section class="stack" id="om-crops"><h2>Crops</h2>
    ${parts.map(p => `<div class="om-crop-row">${cropArt(ref, p)}<div><strong>${escape(p.kind)}</strong>${swatches(p.palette)}
        <label class="om-crop-note"><span class="visually-hidden">Note for this crop</span><input data-crop-note="${p.i}" value="${escape(p.note || '')}" placeholder="What to take from it"></label></div>
      <div class="om-crop-actions"><button type="button" data-crop="similar" data-value="${p.i}">Similar</button><button type="button" data-crop="remove" data-value="${p.i}" aria-label="Remove ${escape(p.kind)} crop">Remove</button></div></div>`).join('')}
    ${sim ? `<div class="stack"><h3>Saves with this ${escape(referenceParts(ref)[+sim.key.split(':')[1]]?.kind.toLowerCase() || 'crop')}’s colours</h3>
      ${sim.items === null ? '<p class="muted">Comparing your library…</p>' : sim.items.length ? organizeCards(sim.items) : '<p class="muted">Nothing close yet.</p>'}</div>` : ''}
  </section>`;
}

// ---------- interactions ----------

function currentRef() { return db.refs.find(r => r.id === organizeReferenceId); }

async function addCrop(ref, region, role) {
  const parts = referenceParts(ref).filter(p => p.region || ref.parts?.length);
  let palette = [];
  try { palette = await paletteOf(ref, region); } catch {}
  parts.push({ kind: role, note: '', region: { x: +region.x.toFixed(4), y: +region.y.toFixed(4), w: +region.w.toFixed(4), h: +region.h.toFixed(4) }, palette });
  ref.parts = parts;
  save();
  show(`${role} crop saved.`);
  render();
}

document.addEventListener('pointerdown', event => {
  const stage = event.target.closest('[data-crop-stage]');
  if (!stage || event.target.closest('[data-crop]') || event.button !== 0) return;
  event.preventDefault();
  const rect = stage.getBoundingClientRect();
  const pos = e => ({ x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)), y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)) });
  const start = pos(event);
  const ghost = document.createElement('div'); ghost.className = 'om-crop-box is-draft'; stage.append(ghost);
  const move = e => { const p = pos(e); const r = { x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) };
    Object.assign(ghost.style, { left: pct(r.x), top: pct(r.y), width: pct(r.w), height: pct(r.h) }); ghost.dataset.r = JSON.stringify(r); };
  const up = () => {
    window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
    const r = ghost.dataset.r && JSON.parse(ghost.dataset.r);
    ghost.remove();
    if (r && r.w > 0.04 && r.h > 0.04) { cropDraft = { refId: stage.dataset.cropStage, region: r }; render(); document.querySelector('.om-crop-pick button')?.focus(); }
  };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
});

document.addEventListener('click', async event => {
  const el = event.target.closest('[data-crop]');
  if (!el) return;
  const ref = currentRef();
  if (!ref) return;
  const action = el.dataset.crop, value = el.dataset.value;
  if (action === 'suggest') {
    if (cropSuggestions.refId === ref.id && cropSuggestions.items.length) { cropSuggestions = { refId: '', items: [], loading: false }; return render(); }
    cropSuggestions = { refId: ref.id, items: [], loading: true }; render();
    try { cropSuggestions.items = await suggestCrops(ref); } catch { show('This image can’t be read for suggestions.'); }
    cropSuggestions.loading = false; render();
  }
  if (action === 'accept') { const s = cropSuggestions.items.splice(+value, 1)[0]; await addCrop(ref, s, s.role); }
  if (action === 'save') { const r = cropDraft.region; cropDraft = null; await addCrop(ref, r, value); }
  if (action === 'cancel') { cropDraft = null; render(); }
  if (action === 'remove') { ref.parts = referenceParts(ref).filter((_, i) => i !== +value); if (!ref.parts.length) delete ref.parts; save(); render(); }
  if (action === 'similar') {
    const part = referenceParts(ref)[+value];
    cropSimilar = { key: `${ref.id}:${value}`, items: null }; render();
    const others = db.refs.filter(r => r.id !== ref.id && r.photo);
    for (const r of others) await ensurePalette(r);
    cropSimilar.items = others.map(r => ({ r, d: paletteDistance(part.palette, r.palette) })).filter(x => x.d < 30).sort((a, b) => a.d - b.d).slice(0, 8).map(x => x.r);
    render();
  }
});

document.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-crop="accept"]')) { event.preventDefault(); event.target.click(); }
});

document.addEventListener('change', event => {
  const input = event.target.closest('[data-crop-note]');
  if (!input) return;
  const ref = currentRef();
  const parts = referenceParts(ref);
  parts[+input.dataset.cropNote].note = input.value.trim();
  ref.parts = parts; save();
});

// Read colours for the open reference after each render.
window.addEventListener('outermind:rendered', () => {
  const ref = currentRef();
  if (ref?.photo && !ref.palette) ensurePalette(ref).then(() => render());
});
