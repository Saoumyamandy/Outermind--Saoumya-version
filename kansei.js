'use strict';
// Kansei scales: how a reference reads, as positions between two opposite
// words (Kansei engineering, Nagamachi). Each scale is measured from the
// image's pixels, so every suggestion can say why. The designer can move a
// scale, rename its words in any language, or cross out a suggested word;
// those changes shift their own scales for every later reference.
// Loads after details.js (uses its colour helpers) and before styles.js.

const kanseiPairs = [
  { id: 'warmth', words: ['cool', 'warm'], row: 'Mood' },
  { id: 'vivid', words: ['muted', 'vivid'], row: 'Mood' },
  { id: 'weight', words: ['light', 'dark'], row: 'Light' },
  { id: 'edge', words: ['soft', 'crisp'], row: 'Texture' },
  { id: 'busy', words: ['calm', 'busy'], row: 'Mood' },
  { id: 'space', words: ['open', 'packed'], row: 'Composition' },
  { id: 'order', words: ['ordered', 'loose'], row: 'Composition' },
  { id: 'surface', words: ['flat', 'textured'], row: 'Texture' }
];
const kClamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const kRound = v => Math.round(v * 10) / 10;

/** Raw numbers from a 96px-wide copy of the image. Same maths as the calibration script. */
function kanseiMeasure(img) {
  const { px, w: W, h: H } = samplePixels(img, undefined, 96);
  const N = Math.min(px.length, W * H);
  const L = new Float32Array(N), C = new Float32Array(N);
  let warmSum = 0, cSum = 0, lSum = 0;
  for (let i = 0; i < N; i++) {
    const [l, a, b] = toLab(px[i]);
    const c = Math.hypot(a, b);
    L[i] = l; C[i] = c; lSum += l; cSum += c;
    warmSum += c * Math.cos(Math.atan2(b, a) - 55 * Math.PI / 180);
  }
  const at = (x, y) => L[y * W + x];
  const grads = [];
  let busy = 0, fineSum = 0, fineN = 0;
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const g = Math.hypot(at(x + 1, y) - at(x, y), at(x, y + 1) - at(x, y));
    grads.push(g); if (g > 8) busy++;
    if (x > 0 && y > 0 && x < W - 1 && y < H - 1 && g < 10) {
      let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += at(x + dx, y + dy);
      fineSum += Math.abs(at(x, y) - s / 9); fineN++;
    }
  }
  grads.sort((a, b) => a - b);
  let empty = 0, cells = 0;
  for (let y = 0; y + 8 <= H; y += 8) for (let x = 0; x + 8 <= W; x += 8) {
    const ls = [], cs = [];
    for (let dy = 0; dy < 8; dy++) for (let dx = 0; dx < 8; dx++) { ls.push(at(x + dx, y + dy)); cs.push(C[(y + dy) * W + x + dx]); }
    const sd = arr => { const m = arr.reduce((s, v) => s + v, 0) / arr.length; return Math.sqrt(arr.reduce((s, v) => s + (v - m) ** 2, 0) / arr.length); };
    if (sd(ls) < 2.5 && sd(cs) < 3) empty++; cells++;
  }
  let lr = 0, tb = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { lr += Math.abs(at(x, y) - at(W - 1 - x, y)); tb += Math.abs(at(x, y) - at(x, H - 1 - y)); }
  return {
    warm: cSum ? warmSum / cSum : 0, chroma: cSum / N, lightness: lSum / N,
    edge: grads[Math.floor(grads.length * 0.9)] || 0, busy: busy / grads.length,
    empty: cells ? empty / cells : 0, mirror: Math.min(lr, tb) / N, fine: fineN ? fineSum / fineN : 0
  };
}

/** Raw numbers → 1 (first word) to 5 (second word), with the reason in plain words. */
function kanseiScales(m) {
  const pct = v => Math.round(v * 100) + '%';
  return {
    warmth: { v: 3 + 2 * kClamp(m.warm, -1, 1) * kClamp(m.chroma / 12), why: m.chroma < 4 ? 'almost no colour, so neither warm nor cool' : `coloured pixels lean ${m.warm > 0 ? 'red-orange-yellow' : 'blue-green'} (${Math.round(Math.abs(m.warm) * 100)} of 100)` },
    vivid: { v: 1 + 4 * kClamp((m.chroma - 3) / 25), why: `average colourfulness ${Math.round(m.chroma)} (5 is near grey, 30 is strong colour)` },
    weight: { v: 1 + 4 * kClamp((90 - m.lightness) / 45), why: `average lightness ${Math.round(m.lightness)} of 100` },
    edge: { v: 1 + 4 * kClamp((m.edge - 3) / 37), why: `strongest edges step ${Math.round(m.edge)} lightness units between neighbouring pixels` },
    busy: { v: 1 + 4 * kClamp((m.busy - 0.05) / 0.4), why: `${pct(m.busy)} of the image is edges or detail` },
    space: { v: 1 + 4 * (1 - kClamp(m.empty / 0.7)), why: `${pct(m.empty)} of the image is plain, empty area` },
    order: { v: 1 + 4 * kClamp((m.mirror - 2) / 23), why: m.mirror < 8 ? 'close to symmetrical' : `left and right differ by ${Math.round(m.mirror)} lightness units on average` },
    surface: { v: 1 + 4 * kClamp((m.fine - 0.4) / 2.5), why: `fine grain of ${m.fine.toFixed(1)} in the smooth areas (under 1 is flat print)` }
  };
}

const kanseiReading = new Set();
let kanseiRenderTimer = 0;
/** Re-draws once measuring settles, on the pages that show scales. */
function kanseiRender(ref) {
  const onRef = typeof organizeReferenceId !== 'undefined' && organizeReferenceId === ref.id;
  const onStyle = typeof styleOpenId !== 'undefined' && styleOpenId;
  if (!onRef && !onStyle) return;
  clearTimeout(kanseiRenderTimer);
  kanseiRenderTimer = setTimeout(() => render(), 120);
}
/** Measures a reference once and keeps the result on it. */
async function kanseiRead(ref) {
  if (!ref?.photo || ref.kind === 'Writing' || ref.kansei || kanseiReading.has(ref.id)) return;
  kanseiReading.add(ref.id);
  try {
    const img = await loadPixels(pixelSrc(ref));
    const scales = kanseiScales(kanseiMeasure(img));
    ref.kansei = Object.fromEntries(Object.entries(scales).map(([id, s]) => [id, { v: kRound(s.v), why: s.why }]));
    kanseiSuggestWords(ref);
    save();
    kanseiRender(ref);
  } catch { /* image can't be read; scales stay empty */ }
  finally { kanseiReading.delete(ref.id); }
}

// ---------- the designer's own scales ----------

function kanseiProfile() {
  db.kanseiProfile = db.kanseiProfile || { bias: {}, words: {} };
  return db.kanseiProfile;
}
const pairWords = pair => kanseiProfile().words[pair.id] || pair.words;
const kanseiBias = id => { const b = kanseiProfile().bias[id]; return b && b.n ? b.sum / b.n : 0; };
function noteBias(id, shift) {
  const p = kanseiProfile();
  const b = p.bias[id] || { sum: 0, n: 0 };
  b.sum += shift; b.n += 1; p.bias[id] = b;
}
/** The measured value, moved by the designer's past corrections, unless they set this one by hand. */
function kanseiValue(ref, id) {
  if (ref.kanseiSet?.[id] != null) return ref.kanseiSet[id];
  const m = ref.kansei?.[id];
  return m ? kRound(kClamp(m.v + kanseiBias(id), 1, 5)) : null;
}

/** Strong readings (near either end) become suggested words in the trait rows. */
function kanseiSuggestWords(ref) {
  const traits = ensureTraits(ref);
  for (const pair of kanseiPairs) {
    const v = kanseiValue(ref, pair.id);
    traits[pair.row] = (traits[pair.row] || []).filter(t => t.k !== pair.id || ref.crossed?.includes(traitKey(pair.row, t.w)));
    if (v == null || (v > 1.8 && v < 4.2)) continue;
    const w = pairWords(pair)[v >= 4.2 ? 1 : 0];
    if (traits[pair.row].some(t => t.w === w)) continue;
    traits[pair.row].push({ w, k: pair.id, why: ref.kansei[pair.id].why });
  }
}

// Crossing out a suggested word tells us this designer reads that scale differently.
if (typeof setTrait === 'function') {
  const baseSetTrait = setTrait;
  setTrait = function (ref, row, w, change) {
    const t = (ref.traits?.[row] || []).find(x => x.w === w && x.k);
    if (t && (change === 'cross' || change === 'restore')) {
      const v = kanseiValue(ref, t.k);
      if (v != null) noteBias(t.k, (change === 'cross' ? -1 : 1) * Math.sign(v - 3) * 0.5);
    }
    return baseSetTrait.apply(this, arguments);
  };
}

const baseEnsureTraits = ensureTraits;
ensureTraits = function (ref) {
  const traits = baseEnsureTraits(ref);
  if (ref && !ref.kansei && ref.photo) kanseiRead(ref);
  return traits;
};

// ---------- details page: the "Reads as" scales ----------

function kanseiBlock(ref) {
  if (!ref.photo || ref.kind === 'Writing') return '';
  if (!ref.kansei) return `<section class="kansei-block"><h2 class="detail-group">Reads as</h2><p class="muted">Measuring the image…</p></section>`;
  const rows = kanseiPairs.map(pair => {
    const [a, b] = pairWords(pair);
    const measured = Math.round(ref.kansei[pair.id].v), mine = Math.round(kanseiValue(ref, pair.id));
    const dots = [1, 2, 3, 4, 5].map(n => `<button type="button" class="k-dot ${n === mine ? 'is-mine' : ''} ${n === measured ? 'is-measured' : ''}" data-kansei="set" data-ref="${escape(ref.id)}" data-pair="${pair.id}" data-value="${n}" aria-label="${escape(a)} to ${escape(b)}: ${n} of 5" aria-pressed="${n === mine}"></button>`).join('');
    return `<div class="k-row" title="Measured: ${escape(ref.kansei[pair.id].why)}"><span class="k-word">${escape(a)}</span><span class="k-dots">${dots}</span><span class="k-word right">${escape(b)}</span></div>`;
  }).join('');
  return `<section class="kansei-block"><header class="k-head"><h2 class="detail-group">Reads as</h2><button type="button" class="text-link muted" data-kansei="words">Your words</button></header>
    <div class="k-rows">${rows}</div><p class="k-key muted"><i class="k-dot is-measured"></i>measured <i class="k-dot is-mine"></i>yours. Hover a row to see why.</p></section>`;
}

const baseTraitsBlock = traitsBlock;
traitsBlock = function (ref) { return kanseiBlock(ref) + baseTraitsBlock(ref); };

document.addEventListener('click', event => {
  const el = event.target.closest('[data-kansei]');
  if (!el) return;
  if (el.dataset.kansei === 'set') {
    const ref = db.refs.find(r => r.id === el.dataset.ref);
    const id = el.dataset.pair, n = Number(el.dataset.value);
    if (!ref?.kansei) return;
    const before = kanseiValue(ref, id);
    ref.kanseiSet = { ...(ref.kanseiSet || {}), [id]: n };
    noteBias(id, n - ref.kansei[id].v);
    const pair = kanseiPairs.find(p => p.id === id);
    noteLook(ref, { note: `${pairWords(pair).join(' ↔ ')}: ${Math.round(before)} → ${n}` });
    kanseiSuggestWords(ref); save(); render();
  }
  if (el.dataset.kansei === 'words') {
    dialog(`<div class="stack"><h2>Your words</h2><p class="muted">Rename either end of a scale in any language. Suggestions use your words from now on.</p>
      ${kanseiPairs.map(pair => { const [a, b] = pairWords(pair); return `<div class="k-word-edit"><input name="${pair.id}-0" value="${escape(a)}" maxlength="24" aria-label="First word"><span>↔</span><input name="${pair.id}-1" value="${escape(b)}" maxlength="24" aria-label="Second word"></div>`; }).join('')}
      ${dialogButtons('Save words')}</div>`, data => {
      const words = kanseiProfile().words;
      for (const pair of kanseiPairs) {
        const a = String(data.get(pair.id + '-0') || '').trim() || pair.words[0], b = String(data.get(pair.id + '-1') || '').trim() || pair.words[1];
        if (a !== pair.words[0] || b !== pair.words[1]) words[pair.id] = [a, b]; else delete words[pair.id];
      }
      db.refs.filter(r => r.kansei).forEach(kanseiSuggestWords);
      save(); render(); return true;
    });
  }
});

// ---------- styles: scales across a style's references, and the rules they become ----------

/** Average and spread of each scale across the references that have been measured. */
function styleScales(refs) {
  return kanseiPairs.map(pair => {
    const vals = refs.map(r => kanseiValue(r, pair.id)).filter(v => v != null);
    if (!vals.length) return { pair, v: null };
    const v = vals.reduce((s, x) => s + x, 0) / vals.length;
    const spread = Math.max(...vals) - Math.min(...vals);
    return { pair, v: kRound(v), spread: kRound(spread), n: vals.length };
  });
}

/** One rule per scale that a tool can apply without asking a follow-up question. */
function kanseiRule(id, v) {
  const lo = v <= 2.4, hi = v >= 3.6;
  const rules = {
    warmth: lo ? 'Tint neutrals cool (blue-grey, hue 200–240). No beige, cream or orange-tinted greys.' : hi ? 'Tint neutrals warm (hue 30–60, like paper or plaster). No blue-greys or pure #FFFFFF.' : 'Keep neutrals close to true grey (chroma under 4).',
    vivid: lo ? 'Every colour stays below 30% saturation. No fully saturated fills anywhere.' : hi ? 'Use 1–2 accents at full strength, each on solid blocks of colour, not thin lines.' : 'One accent at medium strength (40–60% saturation); everything else muted.',
    weight: lo ? 'Keep every screen light: the background colour covers most of it and text is the only dark element.' : hi ? 'At least a third of every screen is dark: full-bleed photos with deep shadow, or a full-width band in the darkest palette colour. Text on dark areas uses the background colour.' : 'Light background with large mid-tone blocks of colour or photography on every screen.',
    edge: lo ? 'Corner radius 12–20px. Shadows blur 16px or more at 12% opacity or less. No 1px outlines.' : hi ? 'Corner radius 0–2px. 1px solid borders. No blurred shadows.' : 'Corner radius 4–8px. Borders or shadows, not both.',
    busy: lo ? 'One focal element per section. At least 96px between sections. No decorative extras.' : hi ? 'Many small items per screen in a tight grid (8–16px gaps). Repetition is welcome.' : 'Two or three items per section. 48–64px between sections.',
    space: lo ? 'Leave at least 40% of every screen empty. Content column no wider than 640px.' : hi ? 'Fill the width. Images run full-bleed. Margins 16–24px.' : 'Standard margins (48–80px). Content column 960–1120px.',
    order: lo ? 'Strict grid. Every edge aligns. Symmetrical sections.' : hi ? 'Break the grid: offset images, overlap one element per section, tilt up to 3°.' : 'Grid for text, freer placement for images.',
    surface: lo ? 'Flat fills only. No gradients, noise or paper textures.' : hi ? 'Add visible texture: a grain or paper overlay at 4–8% opacity, or photos with film grain.' : 'Flat fills; texture only inside photographs.'
  };
  return rules[id];
}

/** Which palette colour does which job: background, text, accents. */
function paletteRoles(palette) {
  const withLab = palette.map(p => { const [l, a, b] = toLab(hexToRgb(p.c)); return { ...p, l, ch: Math.hypot(a, b) }; });
  if (!withLab.length) return null;
  const bg = withLab.filter(p => p.ch < 25).sort((a, b) => b.l - a.l)[0] || withLab.slice().sort((a, b) => b.l - a.l)[0];
  const text = withLab.filter(p => p !== bg).sort((a, b) => a.l - b.l)[0];
  const textOk = text && text.l < 45;
  const rest = withLab.filter(p => p !== bg && (!textOk || p !== text));
  // Palette order follows the style's references, so the first reference's colours lead.
  const accents = rest.filter(p => p.ch >= 10);
  const neutrals = rest.filter(p => p.ch < 10);
  return { bg, text: textOk ? text : null, accents, neutrals };
}

// Defaults the vendors' own docs say their models fall back on (Anthropic Opus 5.5 guide, OpenAI GPT-5.5 and Codex guides).
const vendorDefaults = [
  { rule: 'Cream or off-white page background', clash: roles => roles?.bg && deltaE(roles.bg.c, '#f4f1ea') < 8 },
  { rule: 'Italic accent words inside headlines' },
  { rule: 'Numbered section labels like 01 / 02 / 03' },
  { rule: 'Small monospace labels above headings' },
  { rule: 'Pill-shaped buttons' },
  { rule: 'Purple or indigo accents, purple-to-blue gradients', clash: roles => roles?.accents.some(p => nameColour(p.c) === 'purple' || nameColour(p.c) === 'lavender' || nameColour(p.c) === 'lilac') },
  { rule: 'Inter, Roboto, Arial or system fonts' },
  { rule: 'Cards inside cards; a card around every block' },
  { rule: 'Decorative gradients and glows' },
  { rule: 'A generic hero: big centred headline, subline, two buttons' }
];
