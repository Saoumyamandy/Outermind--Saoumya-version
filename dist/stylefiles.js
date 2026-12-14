'use strict';
// Style files: crops + a locked palette + keep and avoid lists. The way taste leaves OuterMind:
// as context for an agent, a SKILL.md, or settings for a renderer.

if (!Array.isArray(db.styles)) db.styles = [];
let styleOpen = '';

const allCrops = () => db.refs.flatMap(ref => (ref.parts || []).map((part, index) => ({ ref, part, index })).filter(c => c.part.region));
const cropKey = c => `${c.ref.id}:${c.index}`;
const findCrop = key => { const [id, i] = key.split(':'); const ref = db.refs.find(r => r.id === id); const part = ref?.parts?.[+i]; return part?.region ? { ref, part, index: +i } : null; };

function styleById(id) { return db.styles.find(s => s.id === id); }

/** Merges the crops' colours into at most six, most common first. */
function mergedPalette(style) {
  const colours = style.crops.map(findCrop).filter(Boolean).flatMap(c => c.part.palette || []);
  const out = [];
  for (const c of colours) if (!out.some(o => deltaE(o, c) < 12)) out.push(c);
  return out.slice(0, 6);
}

function bumpStyle(style, change) {
  const n = (style.versions?.length || 0) + 1;
  style.versions = [...(style.versions || []), { v: 'v' + n, date: new Date().toISOString(), change }];
  save();
}

function styleSkill(style) {
  const crops = style.crops.map(findCrop).filter(Boolean);
  const slug = style.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'style';
  return `---
name: ${slug}
description: Apply the "${style.name}" style from OuterMind when designing or illustrating for this project.
---

# ${style.name}

Made in OuterMind from the designer's own saves. Edit it there, not here.

## Palette (locked)
${style.palette.map(c => `- ${c}`).join('\n') || '- (none yet)'}

## Keep
${style.keep.map(k => `- ${k}`).join('\n') || '- (none yet)'}

## Avoid
${style.avoid.map(k => `- ${k}`).join('\n') || '- (none yet)'}

## Reference crops
Pass each image cropped to its region, with its role.
${crops.map(c => `- ${c.part.kind}: "${c.ref.title}"${c.ref.sourceUrl ? ` (${c.ref.sourceUrl})` : ''}, region x=${c.part.region.x} y=${c.part.region.y} w=${c.part.region.w} h=${c.part.region.h}${c.part.note ? `. Take: ${c.part.note}` : ''}`).join('\n') || '- (none yet)'}

## Renderer settings (p5.brush watercolour)
detail ${style.brush.detail}, transparency ${style.brush.transparency}, softness ${style.brush.softness}, seed ${style.brush.seed}

## Process
1. Before building, show three distinct directions and say which crops each one used.
2. Never use anything on the avoid list, including default looks.
3. Credit the sources above when the work is shared.
`;
}

function styleFilesView() {
  const style = styleOpen && styleById(styleOpen);
  if (style) return styleDetail(style);
  const crops = allCrops();
  return `<div class="heading"><div><h1 tabindex="-1">Style files</h1><p class="muted">Your crops and rules in one file. Agents read it as context, and workflows lock to it.</p></div>
      <button type="button" class="primary" data-style="new" ${crops.length ? '' : 'disabled'}>New style file</button></div>
    ${!crops.length ? `<section class="om-onramp"><h2>Crop a few saves first</h2><p class="muted">Open an image in the Library and drag over the part that matters, or accept a suggested crop. Style files are built from crops.</p>
      <div class="row"><button type="button" data-action="nav" data-value="Modules">Open Library</button></div></section>` : ''}
    ${db.styles.length ? `<div class="om-style-grid">${db.styles.map(s => `<button type="button" class="om-style-card" data-style="open" data-value="${escape(s.id)}">
        <span class="om-style-thumbs">${s.crops.slice(0, 4).map(findCrop).filter(Boolean).map(c => cropArt(c.ref, c.part)).join('')}</span>
        <strong>${escape(s.name)}</strong>${swatches(s.palette)}<small>${s.crops.length} crops · ${escape(s.versions?.at(-1)?.v || 'v1')}</small></button>`).join('')}</div>` : ''}`;
}

function styleDetail(s) {
  const crops = allCrops();
  const chosen = new Set(s.crops);
  return `<div class="organize-heading-row"><button type="button" data-style="back">← Style files</button>
      <div class="row"><button type="button" data-style="copy">Copy as skill</button><button type="button" data-style="download">Download SKILL.md</button></div></div>
    <div class="heading"><div><label class="visually-hidden" for="style-name">Name</label><input id="style-name" class="om-title-input" data-style-field="name" value="${escape(s.name)}">
      <p class="muted">${s.crops.length} crops · ${escape(s.versions?.at(-1)?.v || 'v1')}</p></div></div>
    <div class="om-style-cols">
      <div class="stack">
        <section class="stack"><h2>Palette</h2>${swatches(s.palette, true)}<p class="muted">${s.palette.join('  ') || 'Add crops to build the palette.'}</p>
          <div class="row"><button type="button" data-style="repalette">Rebuild from crops</button></div></section>
        <section class="stack"><label><strong>Keep</strong><span class="muted"> One per line.</span><textarea data-style-field="keep" rows="4" placeholder="Warm paper ground&#10;Soft edges, no outlines">${escape(s.keep.join('\n'))}</textarea></label>
          <label><strong>Avoid</strong><span class="muted"> One per line. Options you reject in a workflow are added here.</span><textarea data-style-field="avoid" rows="4" placeholder="Gradients&#10;Default AI glow">${escape(s.avoid.join('\n'))}</textarea></label></section>
        <section class="stack"><h2>Versions</h2>${(s.versions || []).slice().reverse().map(v => `<div class="om-version"><span>${escape(v.v)}</span><p>${escape(v.change)}</p><small>${fmtDay(v.date)}</small></div>`).join('')}</section>
      </div>
      <div class="stack">
        <section class="stack"><h2>Crops in this file</h2><p class="muted">Pick the crops this style is made from.</p>
          <div class="om-crop-pickgrid">${crops.map(c => `<label class="om-crop-choice"><input type="checkbox" data-style-crop="${escape(cropKey(c))}" ${chosen.has(cropKey(c)) ? 'checked' : ''}>
            ${cropArt(c.ref, c.part)}<span><strong>${escape(c.part.kind)}</strong> ${swatches(c.part.palette)}</span></label>`).join('')}</div></section>
        <details><summary>Preview the skill</summary><pre>${escape(styleSkill(s))}</pre></details>
      </div></div>`;
}

document.addEventListener('click', async event => {
  const el = event.target.closest('[data-style]');
  if (!el) return;
  const action = el.dataset.style;
  const s = styleById(styleOpen);
  if (action === 'new') {
    const style = { id: uid(), name: 'Untitled style', crops: [], palette: [], keep: [], avoid: [], brush: { detail: 35, transparency: 75, softness: 55, seed: Math.floor(Math.random() * 9000) + 1000 }, versions: [{ v: 'v1', date: new Date().toISOString(), change: 'Created' }] };
    db.styles.push(style); save(); styleOpen = style.id; render(); document.getElementById('style-name')?.select();
  }
  if (action === 'open') { styleOpen = el.dataset.value; render(); }
  if (action === 'back') { styleOpen = ''; render(); }
  if (action === 'repalette' && s) { s.palette = mergedPalette(s); bumpStyle(s, 'Palette rebuilt from crops'); render(); }
  if (action === 'copy' && s) copy(styleSkill(s));
  if (action === 'download' && s) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([styleSkill(s)], { type: 'text/markdown' }));
    a.download = 'SKILL.md'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
});

document.addEventListener('change', event => {
  const s = styleById(styleOpen);
  if (!s) return;
  const t = event.target;
  if (t.dataset.styleCrop) {
    s.crops = t.checked ? [...new Set([...s.crops, t.dataset.styleCrop])] : s.crops.filter(k => k !== t.dataset.styleCrop);
    s.palette = mergedPalette(s);
    bumpStyle(s, `${t.checked ? 'Added' : 'Removed'} a crop`);
    render();
  }
  const field = t.dataset.styleField;
  if (field === 'name') { s.name = t.value.trim() || 'Untitled style'; save(); }
  if (field === 'keep' || field === 'avoid') { s[field] = t.value.split('\n').map(x => x.trim()).filter(Boolean); bumpStyle(s, `${field === 'keep' ? 'Keep' : 'Avoid'} list edited`); render(); }
});
