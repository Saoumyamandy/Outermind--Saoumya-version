'use strict';
// Styles: a collection that sits next to Skills. A skill is how to make
// something; a style is what it should look like. Each style is built from
// references and the way they read to you (their traits): a palette, what to
// keep, what to avoid. It leaves OuterMind as a Markdown file an agent reads.

if (!Array.isArray(db.styles)) db.styles = typeof starterStyles !== 'undefined' ? starterStyles.map(s => ({ ...s, refs: [...s.refs], versions: [...s.versions] })) : [];
let styleOpenId = '';
// Starter styles added after someone's library was saved still show up once.
if (typeof starterStyles !== 'undefined') {
  db.styleSeeds = db.styleSeeds || db.styles.map(s => s.id);
  for (const seed of starterStyles) if (!db.styleSeeds.includes(seed.id)) {
    db.styleSeeds.push(seed.id);
    if (!db.styles.some(s => s.id === seed.id)) db.styles.push({ ...seed, refs: [...seed.refs], versions: [...seed.versions] });
  }
}

const styleRefs = style => style.refs.map(id => db.refs.find(r => r.id === id)).filter(Boolean);
const slugify = text => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'style';

function bumpStyle(style, change) {
  const n = (style.versions?.length || 0) + 1;
  style.versions = [...(style.versions || []), { v: 'v' + n, date: new Date().toISOString().slice(0, 10), change }];
  save();
}

// What a style takes from each reference. A style saved from a board keeps the
// board's picks: tap only a colour on a card and the style takes only that colour.
// No picks for a reference means the whole image.
const styleTakes = (style, ref) => style.picks?.[ref.id] || [];
const takesTrait = (style, ref, row, w) => { const p = styleTakes(style, ref); return !p.length || p.includes(`${row}:*`) || p.includes(`${row}:${w}`) || p.includes(`Sample:${row}|${w}`); };
const takesRow = (style, ref, row) => { const p = styleTakes(style, ref); return !p.length || p.some(k => k.startsWith(row + ':') || k.startsWith(`Sample:${row}|`)); };
// Which trait rows feed each scale.
const scaleRows = { warmth: ['Colour', 'Mood'], vivid: ['Colour', 'Mood'], weight: ['Light'], edge: ['Texture'], busy: ['Composition', 'Mood'], space: ['Composition'], order: ['Composition'], surface: ['Texture'] };
function takenLabel(style, ref) {
  const p = styleTakes(style, ref);
  if (!p.length) return 'Whole image';
  const name = { Colour: 'colours', Composition: 'layout', Texture: 'texture', Mood: 'mood', Light: 'light', Subject: 'subject' };
  const whole = [], by = {};
  for (const k of p) {
    let [row, ...rest] = k.split(':'); let w = rest.join(':');
    if (row === 'Sample') [row, w] = w.split('|');
    if (w === '*') { whole.push(name[row] || row.toLowerCase()); continue; }
    (by[name[row] || row.toLowerCase()] ||= []).push(w);
  }
  return [...(whole.length ? [whole.join(' and ')] : []), ...Object.entries(by).map(([row, ws]) => `${row}: ${ws.join(', ')}`)].join(' · ');
}

/** Palette, keep and avoid, worked out from the references' traits plus anything typed by hand. */
function styleSummary(style) {
  const refs = styleRefs(style);
  refs.forEach(ensureTraits);
  const palette = [];
  for (const ref of refs) for (const t of liveTraits(ref, 'Colour').filter(t => takesTrait(style, ref, 'Colour', t.w))) {
    if (t.c && !palette.some(p => deltaE(p.c, t.c) < 12)) palette.push({ ...t, from: ref.title });
  }
  const counts = new Map();
  for (const ref of refs) for (const row of ['Mood', 'Composition', 'Light', 'Texture']) for (const t of liveTraits(ref, row).filter(t => !t.k && takesTrait(style, ref, row, t.w))) {
    const key = `${row}:${t.w}`; counts.set(key, (counts.get(key) || 0) + 1);
  }
  const keepAuto = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([key]) => key.split(':')[1]);
  const avoidAuto = [...new Set(refs.flatMap(ref => (ref.crossed || []).filter(k => !k.startsWith('Subject:') && !k.startsWith('Colour:') && takesRow(style, ref, k.split(':')[0])).map(k => k.split(':')[1])))];
  const notes = refs.flatMap(ref => [ref.reason ? `“${ref.reason}” (${ref.title})` : '', ...(ref.voice || []).filter(v => v.text).map(v => `“${v.text}” (voice, ${ref.title})`)]).filter(Boolean);
  const pal = palette.slice(0, 6);
  return {
    refs, palette: pal,
    scales: typeof styleScales === 'function' ? styleScales(refs, (ref, pair) => (scaleRows[pair.id] || [pair.row]).some(row => takesRow(style, ref, row))) : [],
    roles: typeof paletteRoles === 'function' ? paletteRoles(pal) : null,
    keep: [...new Set([...style.keep, ...keepAuto.filter(k => !(style.unkeep || []).includes(k))])].filter(k => !style.avoid.includes(k)),
    avoid: [...new Set([...style.avoid, ...avoidAuto.filter(k => !(style.unavoid || []).includes(k))])],
    notes
  };
}

/** The first version of the file: palette, keep and avoid lists. Kept for comparison. */
function styleMarkdownBasic(style) {
  const s = styleSummary(style);
  const version = style.versions?.at(-1)?.v || 'v1';
  const updated = new Date((style.versions?.at(-1)?.date || today()) + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const list = items => items.length ? items.map(x => `- ${x}`).join('\n') : '- (none yet)';
  return `---
name: ${slugify(style.name)}
description: The "${style.name}" style from OuterMind. Use it when designing or illustrating for this project.
---

# ${style.name}
Style · ${version} · ${s.refs.length} ${s.refs.length === 1 ? 'reference' : 'references'} · updated ${updated}

## Palette
${list(s.palette.map(p => `${p.c.toUpperCase()} ${p.w} (${p.from})`))}

## Keep
${list(s.keep)}

## Avoid
${list(s.avoid)}

## References
${s.refs.map((ref, i) => `${i + 1}. ${ref.title}${ref.source && ref.source !== 'OuterMind starter' ? ' · ' + ref.source : ''}${ref.sourceUrl ? ' · ' + ref.sourceUrl : ''}`).join('\n') || '(none yet)'}

## Notes
${list(s.notes)}

## How to use it
1. Use only the palette above for colour, and the keep list for mood and composition.
2. Never use anything on the avoid list, including the tool's default look.
3. Credit the references when the work is shared.
`;
}

/** The style file an agent reads. Every line is a value or a rule, so the agent has nothing to ask. */
function styleMarkdown(style) {
  const s = styleSummary(style);
  const version = style.versions?.at(-1)?.v || 'v1';
  const updated = new Date((style.versions?.at(-1)?.date || today()) + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const list = items => items.length ? items.map(x => `- ${x}`).join('\n') : '- (none yet)';
  const r = s.roles;
  const colours = r ? [
    `- Background: ${r.bg.c.toUpperCase()} (${r.bg.w}). Use it for the page and large surfaces.`,
    r.text ? `- Text: ${r.text.c.toUpperCase()} (${r.text.w}). All body text and headings.` : '- Text: #1A1A1A. None of the references has a dark enough colour for text.',
    ...r.accents.slice(0, 4).map((p, i) => `- Accent ${i + 1}: ${p.c.toUpperCase()} (${p.w}, from ${p.from}).${i === 0 ? ' The main accent: buttons, links, one large block per screen.' : ' Secondary: small areas only.'}`),
    ...r.neutrals.slice(0, 2).map(p => `- Neutral: ${p.c.toUpperCase()} (${p.w}). Borders, captions and secondary text.`),
    '- No other colours. Tints of these at 10–20% are allowed for hover and dividers.'
  ].join('\n') : '- (none yet)';
  const measured = s.scales.filter(x => x.v != null);
  const scaleLines = measured.map(x => {
    const [a, b] = pairWords(x.pair);
    const agree = x.spread > 2 ? ` The references disagree here (spread ${x.spread}); follow the reference nearest the element you are making.` : '';
    return `| ${a} ↔ ${b} | ${x.v} | ${kanseiRule(x.pair.id, x.v)}${agree} |`;
  }).join('\n');
  const avoidDefaults = vendorDefaults.filter(d => !d.clash || !d.clash(r)).map(d => d.rule);
  return `---
name: ${slugify(style.name)}
description: The "${style.name}" style from OuterMind. Read it before designing or illustrating anything for this project. Every rule is specific; apply them as written.
---

# ${style.name}
Style · ${version} · ${s.refs.length} ${s.refs.length === 1 ? 'reference' : 'references'} · updated ${updated}${style.boardTitle ? `\nMade on the board “${style.boardTitle}”: each reference gives only what was taken from it (listed under References).` : ''}

## Colour
${colours}

## How it reads
Each scale runs 1 to 5 between two words. The number is measured from the reference images and corrected by the designer.

| Scale | Value | Rule |
| --- | --- | --- |
${scaleLines || '| (no images measured yet) | | |'}${measured.length && measured.length < s.scales.length ? `\n\nNot set by this style: ${s.scales.filter(x => x.v == null).map(x => pairWords(x.pair).join(' ↔ ')).join(', ')}. Choose these to suit the brief.` : ''}

## Type
Not set by the references. Pick one family that is not Inter, Roboto, Arial or a system font. Use at most two weights. Headings at least 2.5× body size.

## Keep
${list(s.keep)}

## Avoid
${list(s.avoid)}

## Tool defaults to avoid
These come from the AI tools, not from this style. Do not use them unless a rule above asks for one.
${list(avoidDefaults)}

## References
${s.refs.map((ref, i) => `${i + 1}. ${ref.title}${ref.source && ref.source !== 'OuterMind starter' ? ' · ' + ref.source : ''}${ref.sourceUrl ? ' · ' + ref.sourceUrl : ''}${style.picks?.[ref.id]?.length ? '\n   Take only: ' + takenLabel(style, ref) : ''}`).join('\n') || '(none yet)'}

## Notes
${list(s.notes)}

## Check before you finish
1. Count the colours on screen. Anything not listed under Colour is a mistake.
2. Go through the How it reads table row by row and check the rule holds.
3. Remove anything on either avoid list.
4. Credit the references when the work is shared.
`;
}

function downloadStyle(style) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([styleMarkdown(style)], { type: 'text/markdown' }));
  a.download = slugify(style.name) + '.md'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function newStyle(refIds = []) {
  return dialog(`<div class="stack"><h2>New style</h2><label>Name<input name="name" required maxlength="60" placeholder="e.g. Market colour"></label>
    <p class="muted">A style collects references and how they read to you. Agents get it as a Markdown file.</p>${dialogButtons('Make style')}</div>`, data => {
    const name = data.get('name').trim();
    if (!name) return false;
    const style = { id: uid(), name, refs: refIds, keep: [], avoid: [], created: today(), versions: [{ v: 'v1', date: today(), change: refIds.length ? 'Made from ' + (db.refs.find(r => r.id === refIds[0])?.title || 'a reference') : 'Made' }] };
    db.styles.push(style);
    refIds.forEach(id => { const ref = db.refs.find(r => r.id === id); if (ref) noteLook(ref, { note: `Added to ${name}` }); });
    save();
    if (!refIds.length) { styleOpenId = style.id; go('Styles'); }
    else { show(`Made ${name}.`); render(); }
    return true;
  });
}

const swatchRow = (palette, big = false) => `<span class="style-swatches ${big ? 'big' : ''}">${palette.map(p => `<i style="background:${escape(p.c)}" title="${escape(p.w)} ${escape(p.c)}"></i>`).join('')}</span>`;

function stylesView() {
  const open = styleOpenId && db.styles.find(s => s.id === styleOpenId);
  if (open) return styleDetail(open);
  return `<div class="heading library-heading"><div><h1 id="library-title" tabindex="-1">Styles</h1><p class="muted">What your work should look like, built from your references. Agents read each one as a Markdown file.</p></div>
      <button type="button" class="header-add" data-styles="new">+ New style</button></div>
    ${db.styles.length ? `<div class="style-grid">${db.styles.map(style => {
      const s = styleSummary(style);
      return `<button type="button" class="style-card" data-styles="open" data-value="${escape(style.id)}">
        <span class="style-thumbs">${s.refs.slice(0, 4).map(ref => `<span style="background-image:url('${escape(ref.photo || '')}')"></span>`).join('')}</span>
        <strong>${escape(style.name)}</strong>${swatchRow(s.palette)}<small>${s.refs.length} ${s.refs.length === 1 ? 'reference' : 'references'} · ${escape(style.versions?.at(-1)?.v || 'v1')}</small></button>`;
    }).join('')}</div>` : `<section class="import-start module-empty-state"><h2>No styles yet</h2><p class="muted">Open a reference and choose “Add to a style”, or start one here.</p></section>`}`;
}

function styleDetail(style) {
  const s = styleSummary(style);
  return `<div class="detail-bar"><button type="button" class="back-link" data-styles="back"><svg class="back-arrow" width="11" height="8" viewBox="0 0 11 8" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H1.5M4.2 1.3 1.5 4l2.7 2.7"/></svg><span>Styles</span></button>
      <span class="row"><button type="button" data-styles="copy" data-value="${escape(style.id)}">Copy</button><button type="button" class="primary" data-styles="download" data-value="${escape(style.id)}">Download .md</button></span></div>
    <div class="style-head"><label class="visually-hidden" for="style-name">Style name</label><input id="style-name" class="style-title" data-style-name="${escape(style.id)}" value="${escape(style.name)}">
      <p class="detail-cite">Style · ${escape(style.versions?.at(-1)?.v || 'v1')} · ${s.refs.length} ${s.refs.length === 1 ? 'reference' : 'references'}${style.boardTitle ? ` · from the board “${escape(style.boardTitle)}”` : ''}</p></div>
    <div class="detail-grid style-detail-grid">
      <div>
        <dl class="detail-facts">
          <div><dt>Palette</dt><dd>${s.palette.length ? swatchRow(s.palette, true) + `<p class="muted">${s.palette.map(p => `${escape(p.w)} ${escape(p.c.toUpperCase())}`).join(' · ')}</p>` : '<span class="muted">Comes from the colours in its references.</span>'}</dd></div>
          ${s.scales.some(x => x.v != null) ? `<div><dt>Reads as<br><button type="button" class="text-link muted k-words-link" data-kansei="words">Your words</button></dt><dd class="k-rows style-scales">${s.scales.filter(x => x.v != null).map(x => { const [a, b] = pairWords(x.pair); const left = ((x.v - 1) / 4) * 100; return `<div class="k-row" title="${escape(kanseiRule(x.pair.id, x.v))}"><span class="k-word">${escape(a)}</span><span class="k-track"><i style="left:${left}%"></i>${x.spread > 2 ? `<b style="left:${Math.max(0, left - x.spread * 12.5)}%;width:${x.spread * 25}%"></b>` : ''}</span><span class="k-word right">${escape(b)}</span><span class="k-num">${x.v}</span></div>`; }).join('')}<p class="muted">Measured from the images. Hover a row to see the rule it writes into the file.</p></dd></div>` : ''}
          <div><dt>Keep</dt><dd><textarea class="detail-note" data-style-list="keep" data-value="${escape(style.id)}" rows="3" aria-label="Keep, one per line">${escape(s.keep.join('\n'))}</textarea></dd></div>
          <div><dt>Avoid</dt><dd><textarea class="detail-note" data-style-list="avoid" data-value="${escape(style.id)}" rows="3" aria-label="Avoid, one per line" placeholder="Crossed-out traits land here">${escape(s.avoid.join('\n'))}</textarea></dd></div>
          <div><dt>Versions</dt><dd>${(style.versions || []).slice().reverse().map(v => `<p class="style-version"><span class="v">${escape(v.v)}</span>${escape(v.change)} <span class="muted">· ${escape(fmtDate(v.date))}</span></p>`).join('')}</dd></div>
        </dl>
        <section class="detail-section"><h2>References</h2>
          <div class="organize-grid style-refs">${s.refs.map(ref => `<div class="style-ref"><button type="button" class="organize-card" data-organize="open" data-value="${escape(ref.id)}">${organizeArt(ref)}<strong>${escape(ref.title)}</strong></button>
            ${style.picks ? `<small class="style-taken">${escape(takenLabel(style, ref))}</small>` : ''}
            <button type="button" class="text-link muted" data-styles="remove-ref" data-value="${escape(style.id)}" data-ref="${escape(ref.id)}">Remove</button></div>`).join('') || '<p class="muted">Open a reference and choose “Add to a style”.</p>'}</div></section>
      </div>
      <div class="style-md"><div class="style-md-head"><span>${escape(slugify(style.name))}.md</span></div><pre>${escape(styleMarkdown(style))}</pre></div>
    </div>`;
}

document.addEventListener('click', event => {
  const el = event.target.closest('[data-styles]');
  if (!el) return;
  const action = el.dataset.styles;
  const style = db.styles.find(s => s.id === el.dataset.value);
  if (action === 'new') return newStyle();
  if (action === 'open') { styleOpenId = el.dataset.value; organizeReferenceId = ''; return go('Styles'); }
  if (action === 'back') { styleOpenId = ''; return render(); }
  if (action === 'download' && style) return downloadStyle(style);
  if (action === 'copy' && style) return copy(styleMarkdown(style));
  if (action === 'remove-ref' && style) {
    const ref = db.refs.find(r => r.id === el.dataset.ref);
    style.refs = style.refs.filter(id => id !== el.dataset.ref);
    bumpStyle(style, `Removed ${ref?.title || 'a reference'}`);
    return render();
  }
});

document.addEventListener('change', event => {
  const t = event.target;
  if (t.dataset.styleName) {
    const style = db.styles.find(s => s.id === t.dataset.styleName);
    const name = t.value.trim();
    if (style && name && name !== style.name) { bumpStyle(style, `Renamed from ${style.name}`); style.name = name; save(); render(); }
  }
  if (t.dataset.styleList) {
    const style = db.styles.find(s => s.id === t.dataset.value);
    if (!style) return;
    const typed = t.value.split('\n').map(x => x.trim()).filter(Boolean);
    const auto = styleSummary({ ...style, keep: [], avoid: [], unkeep: [], unavoid: [] });
    const field = t.dataset.styleList;
    // What's typed becomes the list. Lines that came from the references and were deleted stay out.
    style[field] = typed;
    style[field === 'keep' ? 'unkeep' : 'unavoid'] = auto[field].filter(k => !typed.includes(k));
    bumpStyle(style, `${field === 'keep' ? 'Keep' : 'Avoid'} list edited`);
    render();
  }
});

/** Board → style: each card gives what was tapped on it (or the whole image if nothing was). */
function cvsSaveStyle() {
  if (!cvs?.board) return;
  const nodes = cvs.board.nodes.filter(n => n.refId && (!cvs.sel.size || cvs.sel.has(n.id)) && db.refs.some(r => r.id === n.refId));
  if (!nodes.length) return show('Add references to the board first.');
  const refs = [], picks = {}, whole = new Set();
  for (const n of nodes) {
    if (!refs.includes(n.refId)) refs.push(n.refId);
    // A card's role (Layout, Colours, Texture, Mood) takes that whole row; tapped traits take just those.
    const roleRows = { layout: ['Composition'], colours: ['Colour'], texture: ['Texture'], mood: ['Mood', 'Light'] };
    const keys = n.sample ? [`${n.sample.row}:${n.sample.w}`] : roleRows[n.role] ? roleRows[n.role].map(row => `${row}:*`) : (n.picked || []);
    if (!keys.length) whole.add(n.refId);
    else picks[n.refId] = [...new Set([...(picks[n.refId] || []), ...keys])];
  }
  whole.forEach(id => delete picks[id]);
  const boardTitle = cvsBoardTitle(cvs.key, cvs.board);
  dialog(`<div class="stack"><h2>Save as style</h2><label>Name<input name="name" required maxlength="60" value="${escape(boardTitle)}"></label>
    <p class="muted">${refs.length} ${refs.length === 1 ? 'reference' : 'references'}. Each gives only what you took from it on the board.</p>${dialogButtons('Save style')}</div>`, data => {
    const name = String(data.get('name') || '').trim();
    if (!name) return false;
    const style = { id: uid(), name, refs, picks, keep: [], avoid: [], boardKey: cvs.key, boardTitle, created: today(), versions: [{ v: 'v1', date: today(), change: `Made on the board “${boardTitle}”` }] };
    db.styles.push(style);
    save();
    styleOpenId = style.id;
    go('Styles');
    return true;
  });
}
