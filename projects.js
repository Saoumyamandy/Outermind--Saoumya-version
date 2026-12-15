'use strict';
// Projects tie the pieces together:
//   Library → sample a part → project (overview + canvas) → send to your agent → close in Maintain → style grows.
// A project is a brief, rules and a style, plus one board (Alex's canvas, library-canvas.js).
// Samples (parts marked on a reference's image, details.js) can go on the board as cropped cards.
// Sending to an agent and closing are recorded as Maintain projects (maintain.js), so Maintain lists real work.

// ---------- samples: parts of references, usable anywhere ----------

const sampleKey = (refId, row, w) => `${refId}|${row}|${w}`;
function findSample(key) {
  const [refId, row, w] = key.split('|');
  const ref = db.refs.find(r => r.id === refId);
  const t = ref?.traits?.[row]?.find(x => x.w === w && x.region);
  return t ? { key, ref, row, w, t } : null;
}
function allSamples() {
  return db.refs.flatMap(ref => {
    if (!ref.photo) return [];
    ensureTraits(ref);
    return traitRows.flatMap(row => (ref.traits[row] || []).filter(t => t.region && !isCrossed(ref, row, t.w) && !ref.hidden?.includes(traitKey(row, t.w)))
      .map(t => ({ key: sampleKey(ref.id, row, t.w), ref, row, w: t.w, t })));
  });
}
const sampleCrop = (s, cls = '') => `<span class="sample-art ${cls}" role="img" aria-label="${escape(s.w)}, from ${escape(s.ref.title)}" style="${regionArt(s.ref, s.t.region)}"></span>`;

// Board card for a sample node (called by library-canvas.js).
function sampleCardHtml(node) {
  const s = findSample(sampleKey(node.refId, node.sample.row, node.sample.w));
  if (!s) return '<div class="cvs-caption"><strong>Sample removed</strong></div>';
  return `<div class="cvs-art">${sampleCrop(s, 'is-board')}</div><div class="cvs-caption"><span class="sample-row">${escape(s.row)}${s.t.c ? ` · ${escape(s.t.c.toUpperCase())}` : ''}</span><strong>${escape(s.w)}</strong><span>From ${escape(s.ref.title)}</span></div>`;
}

// Samples tab of the board's side panel (called by library-canvas.js).
function samplesPanelHtml(board, term) {
  const placed = new Set(board.nodes.filter(n => n.sample).map(n => sampleKey(n.refId, n.sample.row, n.sample.w)));
  const items = allSamples().filter(s => !term || [s.w, s.row, s.ref.title].join(' ').toLowerCase().includes(term));
  return items.map(s => `<button type="button" class="cvs-item${placed.has(s.key) ? ' is-placed' : ''}" data-cvs="place-sample" data-sample-key="${escape(s.key)}" draggable="${!placed.has(s.key)}" title="${escape(s.w)} from ${escape(s.ref.title)}">
      <span class="cvs-thumb">${sampleCrop(s)}</span><span class="cvs-item-text"><strong>${escape(s.w)}</strong><small>${escape(s.row)} · ${escape(s.ref.title)}</small></span></button>`).join('')
    || '<p class="cvs-none">No samples yet. Open a reference, tap a trait and mark where it is, or use “Sample”.</p>';
}

// The agent brief lists what to take from each sample (called by library-canvas.js).
function sampleHandoffLines(nodes) {
  const lines = ['## Samples', '', 'Parts of references, cropped. Take only what the row says from each one.', ''];
  for (const node of nodes) {
    const s = findSample(sampleKey(node.refId, node.sample.row, node.sample.w)); if (!s) continue;
    const r = s.t.region, credit = [s.ref.source, s.ref.year].filter(Boolean).join(', ');
    lines.push(`- ${s.row}: ${s.w}${s.t.c ? ` (${s.t.c.toUpperCase()})` : ''}, from "${s.ref.title}"${credit ? ` (${credit})` : ''}. Crop x=${r.x} y=${r.y} w=${r.w} h=${r.h}.`);
    const area = s.t.area || {}, own = ['Texture', 'Composition', 'Mood'].filter(k => area[k]?.length).map(k => `${k === 'Composition' ? 'shape' : k.toLowerCase()}: ${area[k].join(', ')}`);
    if (own.length || area.Colour?.length) lines.push(`  This area: ${[...own, ...(area.Colour?.length ? ['colours ' + area.Colour.map(c => c.toUpperCase()).join(' ')] : [])].join('; ')}.`);
  }
  return [...lines, ''];
}

/** Puts a sample on a board. Uses the open board, or the given project's board. */
function addSampleToCanvas(key, position = null, boardKey = '') {
  const s = findSample(key);
  if (!s) return false;
  const live = cvs?.root?.isConnected && (!boardKey || cvs.key === boardKey);
  const bkey = live ? cvs.key : boardKey || canvasKey();
  const board = live ? cvs.board : cvsUpgrade(db.canvases?.[bkey] || { nodes: [], links: [] });
  if (board.nodes.some(n => n.sample && sampleKey(n.refId, n.sample.row, n.sample.w) === key)) return true;
  const fresh = { id: uid(), refId: s.ref.id, sample: { row: s.row, w: s.w }, w: 220 };
  const spot = position || cvsFreeSpot(board, live ? cvsViewCenter() : { x: 240, y: 160 }, 220, cvsEstimateHeight(fresh));
  const next = { ...board, v: 3, nodes: [...board.nodes, { ...fresh, x: Math.round(spot.x), y: Math.round(spot.y) }], links: board.links || [], updatedAt: Date.now() };
  if (live) { cvsPersist(next); cvsRenderAll(); cvs.sel = new Set([fresh.id]); cvsPaintSelection(); }
  else { const previous = db.canvases; db.canvases = { ...previous, [bkey]: next }; if (!save()) { db.canvases = previous; return false; } }
  return true;
}

// ---------- projects ----------

if (!Array.isArray(db.omProjects)) db.omProjects = [];
let projectOpenId = '', projectTab = 'Overview';

const projectBoard = p => db.canvases?.[p.boardKey];
const projectStyle = p => (db.styles || []).find(s => s.id === p.styleId);
const maintainRecord = p => p.maintainId && maintain.get(p.maintainId);
function projectStatus(p) {
  const record = maintainRecord(p);
  if (record) return ['closed', 'archived'].includes(record.status) ? 'Closed' : maintain.activeTicket(record) ? 'Agent has access' : 'Active';
  return 'Active';
}
function projectContents(p) {
  const nodes = projectBoard(p)?.nodes || [];
  const refs = [...new Set(nodes.filter(n => n.refId && !n.sample).map(n => n.refId))].map(id => db.refs.find(r => r.id === id)).filter(Boolean);
  const samples = nodes.filter(n => n.sample).map(n => findSample(sampleKey(n.refId, n.sample.row, n.sample.w))).filter(Boolean);
  const notes = nodes.filter(n => n.plain && n.note);
  return { refs, samples, notes };
}

function newProject({ title, brief = '', rules = [], styleId = '' }) {
  const boardKey = cvsCreateBoard(title);
  if (!boardKey) return null;
  const p = { id: 'proj-' + uid(), title, brief, rules, styleId, boardKey, created: new Date().toISOString() };
  db.omProjects.unshift(p);
  save();
  return p;
}

// Every existing board becomes a project, so boards and projects are one thing.
function foldBoardsIntoProjects() {
  const owned = new Set(db.omProjects.map(p => p.boardKey));
  for (const { key, title } of cvsBoardList()) {
    if (owned.has(key)) continue;
    db.omProjects.push({ id: 'proj-' + uid(), title, brief: '', rules: [], styleId: '', boardKey: key, created: new Date().toISOString() });
  }
}

// The worked example from the welcome animation: a flower market landing page, sent to Codex, ready for review.
function seedExampleProject() {
  if (db.omProjectsSeeded) return;
  db.omProjectsSeeded = true;
  const key = 'board:flower-market';
  const has = id => db.refs.some(r => r.id === id);
  if (!has('ref-26')) { save(); return; }
  ['ref-26', 'ref-29', 'ref-30'].forEach(id => ensureTraits(db.refs.find(r => r.id === id)));
  const nodes = [
    { id: 'fm-brief', x: 420, y: 230, note: 'Brief: landing page for a flower market', plain: true },
    { id: 'fm-rule', x: 420, y: 60, note: 'Rule: no stock photos', plain: true },
    { id: 'fm-s1', x: 40, y: 20, refId: 'ref-26', sample: { row: 'Colour', w: 'turquoise' }, w: 220 },
    { id: 'fm-s2', x: 40, y: 300, refId: 'ref-26', sample: { row: 'Composition', w: 'doorway frame' }, w: 220 },
    ...(has('ref-30') ? [{ id: 'fm-r1', x: 40, y: 580, refId: 'ref-30', w: 220 }] : []),
    ...(has('ref-12') ? [{ id: 'fm-r3', x: 960, y: 420, refId: 'ref-12', role: 'colours', w: 240 }] : []),
    ...(has('ref-29') ? [{ id: 'fm-r2', x: 960, y: 40, refId: 'ref-29', role: 'mood', w: 240 }] : [])
  ];
  const links = [
    { id: 'fm-l1', from: 'fm-s1', to: 'fm-brief', label: 'colour' },
    { id: 'fm-l2', from: 'fm-s2', to: 'fm-brief', label: 'layout' },
    ...(has('ref-30') ? [{ id: 'fm-l3', from: 'fm-r1', to: 'fm-brief', label: 'type' }] : []),
    ...(has('ref-29') ? [{ id: 'fm-l4', from: 'fm-r2', to: 'fm-brief', label: 'mood' }] : [])
  ];
  db.canvases = { ...(db.canvases || {}), [key]: { v: 3, title: 'Flower market landing page', nodes, links, createdAt: Date.parse('2026-12-03'), updatedAt: Date.parse('2026-12-14') } };
  const p = { id: 'proj-flower-market', title: 'Flower market landing page', brief: 'A landing page for a neighbourhood flower market. Warm and handmade, easy to read on a phone.',
    rules: ['No stock photos', 'Credit every image'], styleId: (db.styles || []).some(s => s.id === 'style-market-colour') ? 'style-market-colour' : '', boardKey: key, created: '2026-12-03T10:00:00.000Z' };
  db.omProjects.unshift(p);
  save();
  if (typeof maintain !== 'undefined') { p.maintainId = 'mt-' + p.id; maintain.storeProject(maintainFromProject(p, 'ready')); save(); }
}

/** A Maintain record for a project: what the agent could read, and the board it came from. */
function maintainFromProject(p, status) {
  const style = projectStyle(p);
  const { refs, samples, notes } = projectContents(p);
  const palette = style ? styleSummary(style).palette.map(x => x.c) : [];
  const items = [
    ...refs.map(r => ({ id: r.id, kind: r.moduleId === 'skills' ? 'skill' : 'reference', title: r.title, credit: r.credit || r.source, used: true })),
    ...[...new Set(samples.map(s => s.ref))].filter(r => !refs.includes(r)).map(r => ({ id: r.id, kind: 'reference', title: r.title + ' (sampled)', credit: r.credit || r.source, used: true })),
    ...notes.map(n => ({ id: n.id, kind: 'note', title: n.note.slice(0, 55), used: true }))
  ];
  const now = Date.now(), existing = maintainRecord(p);
  return {
    ...(existing || {}), id: p.maintainId, projectId: p.id, title: p.title, direction: 'style', directionName: style?.name || 'No style',
    flow: { key: 'project', name: 'Board', steps: ['Brief', 'Board', 'Make'], source: 'OuterMind board' },
    linkTitle: projectBoard(p)?.title || p.title, boardKey: p.boardKey,
    colors: [...palette, '#d8d4de', '#efedf2', '#24222b'].slice(0, 3), items,
    status, created: existing?.created || now, updated: now, note: existing?.note || '', revision: existing?.revision || 0,
    ticket: { open: !['closed', 'archived'].includes(status), renewed: false, scope: ['link', ...items.map(i => i.kind + ':' + i.id)] }
  };
}

function projectHandoff(p) {
  const style = projectStyle(p);
  const board = projectBoard(p);
  const prev = cvs; // reuse Alex's board brief for the references, notes and connections
  cvs = { board: cvsUpgrade(board || { nodes: [], links: [] }) };
  const boardText = cvsHandoff(null).split('\n').slice(1).join('\n');
  cvs = prev;
  return [`# ${p.title}`, '', '## Brief', '', p.brief || '(no brief yet)', '',
    ...(p.rules.length ? ['## Rules', '', ...p.rules.map(r => `- ${r}`), ''] : []),
    ...(style ? ['## Style', '', `Use the "${style.name}" style. Its file is attached below.`, ''] : []),
    boardText.trim(), '',
    ...(style ? ['---', '', styleMarkdown(style)] : [])].join('\n').trim() + '\n';
}

// ---------- views ----------

function projectsView() {
  const p = projectOpenId && db.omProjects.find(x => x.id === projectOpenId);
  if (p) return projectPage(p);
  const cards = db.omProjects.map(p => {
    const { refs, samples } = projectContents(p);
    const covers = [...samples.map(s => sampleCrop(s)), ...refs.map(r => organizeArt(r))].slice(0, 3);
    const style = projectStyle(p);
    return `<button type="button" class="project-card" data-proj="open" data-id="${escape(p.id)}">
      <span class="project-cover">${[0, 1, 2].map(i => `<span>${covers[i] || ''}</span>`).join('')}</span>
      <span class="project-status">${escape(projectStatus(p))}</span><strong>${escape(p.title)}</strong>
      <small>${refs.length} ${refs.length === 1 ? 'reference' : 'references'} · ${samples.length} ${samples.length === 1 ? 'sample' : 'samples'}${style ? ' · ' + escape(style.name) : ''}</small></button>`;
  }).join('');
  return `<div class="heading library-heading"><div><h1 id="library-title" tabindex="-1">Boards</h1></div><button type="button" class="header-add" data-proj="new">+ New board</button></div>
    <div class="project-grid">${cards || ''}<button type="button" class="project-card is-new" data-proj="new"><span class="project-cover is-new" aria-hidden="true">+</span><strong>New board</strong><small>A brief and a blank canvas</small></button></div>`;
}

function projectPage(p) {
  canvasBoardKey = p.boardKey;
  const style = projectStyle(p);
  const status = projectStatus(p);
  const closed = status === 'Closed';
  const tabs = ['Overview', 'Canvas'].map(t => `<button type="button" data-proj="tab" data-value="${t}" aria-pressed="${projectTab === t}">${t}</button>`).join('');
  const head = `<div class="detail-bar"><button type="button" class="back-link" data-proj="back"><svg class="back-arrow" width="11" height="8" viewBox="0 0 11 8" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H1.5M4.2 1.3 1.5 4l2.7 2.7"/></svg><span>Boards</span></button>
      <span class="row">${closed ? `<button type="button" data-proj="maintain">Open in Maintain</button>` : `<button type="button" data-proj="close">Close board</button><button type="button" class="primary" data-proj="send">Send to agent</button>`}</span></div>
    <div class="project-head"><label class="visually-hidden" for="project-name">Board name</label><input id="project-name" class="style-title" data-proj-field="title" value="${escape(p.title)}">
      <p class="detail-cite">${escape(status)}${style ? ' · ' + escape(style.name) : ''}</p>
      <div class="project-tabs" role="group" aria-label="View">${tabs}</div></div>`;
  if (projectTab === 'Canvas') return head + cvsBoard();
  const { notes } = projectContents(p);
  const record = maintainRecord(p);
  const boardNodes = visibleCanvasNodes(cvsUpgrade(projectBoard(p) || { nodes: [], links: [] })).filter(n => n.refId);
  const summary = roleSummaryLine(boardNodes);
  const cards = boardNodes.map(n => {
    const ref = db.refs.find(r => r.id === n.refId); if (!ref) return null;
    const role = nodeRole(n);
    const region = n.sample ? findSample(sampleKey(n.refId, n.sample.row, n.sample.w))?.t.region : role === 'texture' ? n.crop : null;
    return { role, title: n.sample ? n.sample.w : ref.title, sub: n.sample ? `${n.sample.row} · ${ref.title}` : (role === 'whole' ? ref.kind || '' : roleWords(ref, { layout: 'Composition', colours: 'Colour', mood: 'Mood', texture: 'Texture' }[role]) || ''),
      art: ref.photo ? (region ? regionArt(ref, region) : `background-image:url('${escape(ref.photo)}');background-size:cover;background-position:center`) : '' };
  }).filter(Boolean);
  const access = record ? (maintain.activeTicket(record) ? `Read only, this board. Ends when you close it.` : 'Ended') : 'Not sent to an agent yet';
  return head + `<div class="detail-grid style-detail-grid project-overview"><div>
      <dl class="detail-facts">
        <div><dt>Brief</dt><dd><textarea class="detail-note" data-proj-field="brief" rows="2" placeholder="What are you making?" aria-label="Brief">${escape(p.brief)}</textarea></dd></div>
        <div><dt>Rules</dt><dd><textarea class="detail-note" data-proj-field="rules" rows="2" placeholder="One per line, e.g. No stock photos" aria-label="Rules, one per line">${escape(p.rules.join('\n'))}</textarea></dd></div>
        <div><dt>Style</dt><dd class="style-line"><span>${style ? `<button type="button" class="text-link" data-styles="open" data-value="${escape(style.id)}">${escape(style.name)}</button> ${swatchRow(styleSummary(style).palette)}` : '<span class="muted">No style</span>'}</span>
          <span class="style-line-actions"><label class="visually-hidden" for="project-style">Style</label><select id="project-style" data-proj-field="styleId"><option value="">No style</option>${(db.styles || []).map(s => `<option value="${escape(s.id)}" ${s.id === p.styleId ? 'selected' : ''}>${escape(s.name)}</option>`).join('')}</select></span></dd></div>
        <div><dt>Agent access</dt><dd>${escape(access)}</dd></div>
      </dl>
      <section class="detail-section"><header class="organize-heading-row"><h2>On the canvas</h2><button type="button" data-proj="tab" data-value="Canvas">Open canvas</button></header>
        ${summary ? `<p class="take-line">${escape(summary)}</p>` : ''}
        ${cards.length ? `<ul class="sample-list is-compact">${cards.map(c => `<li><span class="part-crop" style="${c.art}"></span><span><strong>${escape(c.title)}</strong><small>${escape(c.sub)}</small></span>${roleTag(c.role)}</li>`).join('')}</ul>`
          : '<p class="muted">Open the canvas and drag in a layout from one reference, colours from another.</p>'}</section>
      ${notes.length ? `<section class="detail-section"><h2>Notes on the canvas</h2>${notes.map(n => `<p>${escape(n.note)}</p>`).join('')}</section>` : ''}
    </div>
    <div class="style-md"><div class="style-md-head"><span>What your agent gets</span></div><pre>${escape(projectHandoff(p))}</pre></div></div>`;
}

function samplesView() {
  const items = allSamples();
  return `<div class="heading library-heading"><div><h1 id="library-title" tabindex="-1">Samples</h1><p class="muted">Parts you marked on your references. Drag them onto a project canvas, or use one as inspo.</p></div></div>
    ${items.length ? `<ul class="sample-list">${items.map(s => `<li><button type="button" class="sample-line" data-sample-open="${escape(s.key)}"><span class="part-crop is-big" style="${regionArt(s.ref, s.t.region)}"></span>
        <span><strong>${escape(s.w)}</strong><small>${escape(s.row)} · ${escape(s.ref.title)}</small></span></button>
        <button type="button" class="small-button" data-sample-inspo="${escape(s.key)}">Use as inspo</button></li>`).join('')}</ul>`
      : '<section class="import-start module-empty-state"><h2>No samples yet</h2><p class="muted">Open a reference, tap a trait and mark where it is on the image.</p></section>'}`;
}

// ---------- choosing a project ----------

function pickProject(title, onPick) {
  const open = db.omProjects.filter(p => projectStatus(p) !== 'Closed');
  dialog(`<div class="stack"><h2>${escape(title)}</h2><div class="cvs-pick">${open.map(p => `<button type="button" data-pick="${escape(p.id)}"><strong>${escape(p.title)}</strong><small>${projectContents(p).refs.length} references</small></button>`).join('')}
    <button type="button" data-pick="new" class="cvs-pick-new"><strong>+ New board</strong></button></div>
    <div class="row right"><button type="button" data-close>Cancel</button></div></div>`);
  $('form').querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
    $('dialog').close();
    if (b.dataset.pick !== 'new') return onPick(db.omProjects.find(p => p.id === b.dataset.pick));
    askNewProject(onPick);
  });
}

function askNewProject(then) {
  dialog(`<div class="stack"><h2>New board</h2><label>Name<input name="title" required maxlength="60" placeholder="e.g. Flower market landing page"></label>
    <label>Brief<textarea name="brief" rows="2" placeholder="What are you making? One or two lines."></textarea></label>${dialogButtons('Make board')}</div>`, data => {
    const p = newProject({ title: data.get('title').trim() || 'Untitled board', brief: data.get('brief').trim() });
    if (!p) return false;
    setTimeout(() => then(p), 0);
    return true;
  });
}

function openProject(p, tab = 'Overview') { projectOpenId = p.id; projectTab = tab; organizeReferenceId = ''; go('Projects'); }

/** "Add to board" on a details page: the reference goes on that project's canvas. */
function addRefToProject(ref) {
  pickProject('Add to board', p => {
    const before = canvasBoardKey; canvasBoardKey = p.boardKey;
    addReferencesToCanvas([ref.id]);
    canvasBoardKey = before;
    noteLook(ref, { note: `Added to ${p.title}` }); save();
    render();
    boardStack(p, { ref });
  });
}

/** After something lands on a board: a small stack of the board's latest items, the new one
    dropping on top, with the board's name and an arrow. Click it to open the board. */
let boardStackTimer = 0;
function boardStack(p, added) {
  document.querySelector('.board-stack')?.remove();
  clearTimeout(boardStackTimer);
  const art = (ref, region) => region && typeof regionArt === 'function' ? regionArt(ref, region)
    : ref?.photo ? `background-image:url('${escape(ref.photo)}')` : '';
  const { refs } = projectContents(p);
  const older = refs.filter(r => r.id !== added.ref?.id).slice(-2);
  const cards = [...older.map(r => ({ style: art(r), cls: 'is-old' })), { style: art(added.ref, added.region), cls: 'is-new' }];
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'board-stack';
  el.dataset.proj = 'open';
  el.dataset.id = p.id;
  el.setAttribute('aria-label', `Added to ${p.title}. Open the board.`);
  el.innerHTML = `<span class="bs-cards" aria-hidden="true">${cards.map((c, i) => `<i class="bs-card ${c.cls} at-${cards.length - 1 - i}" style="${c.style}"></i>`).join('')}</span>
    <span class="bs-label">${escape(p.title)}</span>
    <svg class="bs-arrow" width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 1.5v12.5M1.8 9 7 14.2 12.2 9"/></svg>`;
  document.body.appendChild(el);
  el.addEventListener('click', () => el.remove());
  boardStackTimer = setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 300); }, 4200);
}

/** "Use as inspo": a sample goes on a project's canvas as a cropped card. */
function useSampleAsInspo(key) {
  const s = findSample(key);
  if (!s) return;
  pickProject(`Use “${s.w}” as inspo`, p => {
    addSampleToCanvas(key, null, p.boardKey);
    noteLook(s.ref, { note: `Used ${s.w} in ${p.title}` }); save();
    render();
    boardStack(p, { ref: s.ref, region: s.t?.region || s.region });
  });
}

function closeProject(p) {
  const style = projectStyle(p);
  const { refs, samples } = projectContents(p);
  const sources = [...new Set([...refs, ...samples.map(s => s.ref)])];
  const fresh = style ? sources.filter(r => !style.refs.includes(r.id)) : [];
  dialog(`<div class="stack"><h2>Close ${escape(p.title)}?</h2>
    <p class="muted">Your agent’s access ends. The board and its canvas stay, and you can review what to keep in Maintain.</p>
    ${style ? (fresh.length ? `<label class="check"><input type="checkbox" name="grow" checked> Add ${fresh.length} ${fresh.length === 1 ? 'reference' : 'references'} from this project to ${escape(style.name)}, with their samples</label>` : `<p class="muted">Everything on the canvas is already in ${escape(style.name)}.</p>`) : '<p class="muted">This project has no style, so nothing is added to one.</p>'}
    ${dialogButtons('Close board')}</div>`, data => {
    if (style && data.has('grow') && fresh.length) {
      style.refs = [...new Set([...style.refs, ...fresh.map(r => r.id)])];
      bumpStyle(style, `Added ${fresh.length} from ${p.title}`);
      fresh.forEach(r => noteLook(r, { note: `Added to ${style.name} when ${p.title} closed` }));
    }
    p.maintainId = p.maintainId || 'mt-' + p.id;
    maintain.storeProject(maintainFromProject(p, 'closed'));
    save();
    setTimeout(() => { maintain.open(p.maintainId, { reviewClosing: true }); go('Maintain'); show(style && data.has('grow') && fresh.length ? `Closed. ${style.name} now has ${style.refs.length} references.` : 'Closed. Your agent’s access has ended.'); }, 0);
    return true;
  });
}

function sendProject(p) {
  p.maintainId = p.maintainId || 'mt-' + p.id;
  const record = maintainRecord(p);
  maintain.storeProject(maintainFromProject(p, record && !['closed', 'archived'].includes(record.status) ? record.status : 'active'));
  save();
  showAgentBrief(projectHandoff(p), 'this board: brief, rules, style, samples and references', p.title);
  render();
}

// ---------- events ----------

document.addEventListener('click', event => {
  const el = event.target.closest('[data-proj],[data-sample-open],[data-sample-inspo]');
  if (!el || $('om-workspace').hidden) return;
  if (el.dataset.sampleOpen) {
    const s = findSample(el.dataset.sampleOpen); if (!s) return;
    openOrganizeReference(s.ref.id);
    detailShow = { row: s.row, w: s.w }; lastDetailRef = s.ref.id; render();
    return;
  }
  if (el.dataset.sampleInspo) return useSampleAsInspo(el.dataset.sampleInspo);
  const action = el.dataset.proj;
  const p = db.omProjects.find(x => x.id === (el.dataset.id || projectOpenId));
  if (action === 'new') return askNewProject(np => openProject(np, 'Canvas'));
  if (action === 'open' && p) return openProject(p);
  if (action === 'back') { projectOpenId = ''; return render(); }
  if (action === 'tab') { projectTab = el.dataset.value; cvs = null; return render(); }
  if (action === 'send' && p) return sendProject(p);
  if (action === 'close' && p) return closeProject(p);
  if (action === 'maintain' && p) { maintain.open(p.maintainId); return go('Maintain'); }
});

document.addEventListener('change', event => {
  const field = event.target.dataset?.projField;
  const p = field && db.omProjects.find(x => x.id === projectOpenId);
  if (!p) return;
  const value = event.target.value;
  if (field === 'title') {
    p.title = value.trim() || 'Untitled board';
    const board = projectBoard(p); if (board) db.canvases = { ...db.canvases, [p.boardKey]: { ...board, title: p.title } };
  }
  if (field === 'brief') p.brief = value.trim();
  if (field === 'rules') p.rules = value.split('\n').map(x => x.trim()).filter(Boolean);
  if (field === 'styleId') p.styleId = value;
  save();
  if (field !== 'brief' && field !== 'rules') render();
  else { const pre = document.querySelector('.project-overview .style-md pre'); if (pre) pre.textContent = projectHandoff(p); }
});

window.addEventListener('outermind:rendered', () => {
  // Keep the canvas open board in step when a project's canvas tab is showing.
  if (page === 'Projects' && projectOpenId && projectTab === 'Canvas') $('om-workspace').classList.add('project-canvas');
  else $('om-workspace').classList.remove('project-canvas');
});

foldBoardsIntoProjects();
seedExampleProject();

document.addEventListener('click', event => {
  if (!event.target.closest('[data-ref-project]')) return;
  const ref = db.refs.find(r => r.id === organizeReferenceId);
  if (ref) addRefToProject(ref);
});

// ---------- roles: what you take from each card on a canvas ----------
// A reference card can stand for the whole image, or just its layout, colours, texture or mood.
// Layout from one image, colours from another, texture from a third: three cards, three roles.

const ROLES = { whole: 'Whole', layout: 'Layout', colours: 'Colours', texture: 'Texture', mood: 'Mood' };
const rowRole = { Colour: 'colours', Composition: 'layout', Texture: 'texture', Mood: 'mood', Light: 'mood', Subject: 'whole' };
const nodeRole = node => node.sample ? rowRole[node.sample.row] || 'whole' : node.role || 'whole';
const roleTag = role => `<span class="role-tag is-${role}">${ROLES[role] || 'Whole'}</span>`;
const roleWords = (ref, row) => liveTraits(ref, row).map(t => t.w).slice(0, 3).join(', ');

function roleCardHtml(node) {
  const ref = db.refs.find(r => r.id === node.refId);
  if (!ref) return '';
  ensureTraits(ref);
  const role = node.role, credit = `<span>From ${escape(ref.title)}</span>`;
  if (role === 'colours') {
    const colours = liveTraits(ref, 'Colour').filter(t => t.c);
    return `${roleTag(role)}<div class="role-swatches">${colours.map(t => `<span><i style="background:${escape(t.c)}"></i><small>${escape(t.w)}</small></span>`).join('') || '<small>No colours yet</small>'}</div>
      <div class="cvs-caption role-caption">${ref.photo ? `<span class="role-mini" style="background-image:url('${escape(ref.photo)}')"></span>` : ''}${credit}</div>`;
  }
  if (role === 'texture') {
    // Zoom well into the marked texture area, so the surface fills the card.
    const c = node.crop || { x: .3, y: .3, w: .4, h: .4 };
    const zoom = { x: c.x + c.w * .3, y: c.y + c.h * .3, w: c.w * .4, h: c.h * .4 };
    return `${roleTag(role)}<div class="cvs-art role-zoom"><span class="sample-art is-board" style="${regionArt(ref, zoom)}"></span><b class="role-zoom-x">×${Math.round(1 / zoom.w)}</b></div>
      <div class="cvs-caption"><strong>${escape(roleWords(ref, 'Texture') || 'Texture')}</strong>${credit}</div>`;
  }
  if (role === 'layout') {
    // The image faded back with its structure traced over it.
    const trace = roleTrace(ref);
    return `${roleTag(role)}<div class="cvs-art role-trace">${roleImageSrc(ref) ? `<span class="role-trace-img" style="background-image:url('${escape(roleImageSrc(ref))}')"></span>` : organizeArt(ref)}${trace}</div>
      <div class="cvs-caption"><strong>${escape(roleWords(ref, 'Composition') || 'Layout')}</strong>${credit}</div>`;
  }
  // Mood: the words lead, over a darkened image.
  const words = [...liveTraits(ref, 'Mood'), ...liveTraits(ref, 'Light')].map(t => t.w).slice(0, 4);
  return `${roleTag(role)}<div class="cvs-art role-mood">${ref.photo ? `<span class="role-mood-img" style="background-image:url('${escape(ref.photo)}')"></span>` : ''}
      <span class="role-mood-words">${words.length ? words.map(w => `<span>${escape(w)}</span>`).join('') : '<em>Add mood words on the details page</em>'}</span></div>
    <div class="cvs-caption">${credit}</div>`;
}

// Layout traces: a wireframe of the image. Content blocks are found against the
// background colour and drawn as boxes; edges that several blocks share become guides.
// Photos with no plain background fall back to the strongest horizontal/vertical lines.
const traceCache = new Map();
function roleImageSrc(ref) {
  if (ref?.photo) return ref.photo;
  const preview = typeof referencePreview === 'function' ? referencePreview(ref) : null;
  return preview && preview[3] !== 'video' ? 'library-assets/' + preview[0] : '';
}
function roleTrace(ref) {
  const src = roleImageSrc(ref);
  if (!src) return '';
  if (traceCache.has(ref.id)) return traceCache.get(ref.id) || '';
  traceCache.set(ref.id, '');
  (async () => {
    try {
      const img = await loadPixels(ref.photo ? pixelSrc(ref) : src);
      traceCache.set(ref.id, layoutWireframe(img));
      if (cvs?.root?.isConnected) cvsRenderAll();
    } catch { /* image can't be read; the card shows the faded image alone */ }
  })();
  return '';
}

function layoutWireframe(img) {
  const W = 160, H = Math.max(40, Math.round(W * img.naturalHeight / img.naturalWidth));
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, W, H);
  const d = ctx.getImageData(0, 0, W, H).data;
  // Background: median colour of the border pixels.
  const border = [];
  for (let x = 0; x < W; x++) border.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) border.push(y * W, y * W + W - 1);
  const med = ch => { const v = border.map(i => d[i * 4 + ch]).sort((a, b) => a - b); return v[v.length >> 1]; };
  const bg = [med(0), med(1), med(2)];
  const ink = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const dr = d[i * 4] - bg[0], dg = d[i * 4 + 1] - bg[1], db = d[i * 4 + 2] - bg[2];
    ink[i] = dr * dr + dg * dg + db * db > 30 * 30 ? 1 : 0;
  }
  // Join the parts of one block (lines of text, details) with a small dilation.
  const R = 2, fat = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (ink[y * W + x])
    for (let yy = Math.max(0, y - R); yy <= Math.min(H - 1, y + R); yy++)
      for (let xx = Math.max(0, x - R); xx <= Math.min(W - 1, x + R); xx++) fat[yy * W + xx] = 1;
  // Connected blocks → bounding boxes.
  const seen = new Uint8Array(W * H), boxes = [], stack = [];
  for (let i = 0; i < W * H; i++) {
    if (!fat[i] || seen[i]) continue;
    let x0 = W, y0 = H, x1 = 0, y1 = 0, n = 0; stack.push(i); seen[i] = 1;
    while (stack.length) {
      const k = stack.pop(), x = k % W, y = (k / W) | 0; n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const j of [k - 1, k + 1, k - W, k + W]) {
        if (j < 0 || j >= W * H || seen[j] || !fat[j]) continue;
        if ((j === k - 1 && x === 0) || (j === k + 1 && x === W - 1)) continue;
        seen[j] = 1; stack.push(j);
      }
    }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (bw * bh > W * H * .004 && bw > 3 && bh > 3) boxes.push({ x: x0, y: y0, w: bw, h: bh });
  }
  const big = boxes.filter(b => b.w * b.h > W * H * .7);
  const svg = inner => `<svg class="role-trace-lines" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
  const line = (x1, y1, x2, y2, cls) => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  if (boxes.length && !big.length) {
    const kept = boxes.sort((a, b) => b.w * b.h - a.w * a.h).slice(0, 24);
    // Guides: block edges that several blocks line up on.
    const need = kept.length >= 6 ? 3 : 2;
    const guides = (vals, len, vertical) => {
      const out = [];
      vals.sort((a, b) => a - b).forEach(v => {
        const group = vals.filter(u => Math.abs(u - v) <= 2.5);
        if (group.length >= need && !out.some(o => Math.abs(o - v) <= 5)) out.push(v);
      });
      return out.slice(0, 8).map(v => vertical ? line(v, 0, v, len, 'g') : line(0, v, len, v, 'g')).join('');
    };
    const xs = kept.flatMap(b => [b.x, b.x + b.w]);
    const ys = kept.flatMap(b => [b.y, b.y + b.h]);
    return svg(guides(xs, H, true) + guides(ys, W, false) +
      kept.map(b => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}"/>` + line(b.x, b.y, b.x + b.w, b.y + b.h, 'x') + line(b.x + b.w, b.y, b.x, b.y + b.h, 'x')).join(''));
  }
  // No plain background: draw only the clearly strongest straight lines.
  const L = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) L[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
  const col = new Float32Array(W), row = new Float32Array(H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const k = y * W + x;
    col[x] += Math.abs(L[k + 1] - L[k - 1]); row[y] += Math.abs(L[k + W] - L[k - W]);
  }
  const peaks = (arr, n, len) => {
    const mean = arr.reduce((a, b) => a + b, 0) / len;
    const out = [], idx = [...arr.keys()].filter(i => i > 3 && i < len - 4 && arr[i] > mean * 1.8).sort((a, b) => arr[b] - arr[a]);
    for (const i of idx) { if (out.length >= n) break; if (!out.some(o => Math.abs(o - i) < len * .1)) out.push(i); }
    return out;
  };
  return svg(peaks(col, 3, W).map(x => line(x, 0, x, H, 'm')).join('') + peaks(row, 3, H).map(y => line(0, y, W, y, 'm')).join(''));
}

function roleContextHtml(node) {
  const role = nodeRole(node);
  return `<span class="role-pick" role="group" aria-label="Take from this card. Use the left and right arrow keys to switch.">`
    + `<button type="button" class="role-step" data-cvs="role-step" data-dir="-1" aria-label="Previous (←)" title="Previous (←)">‹</button>`
    + Object.entries(ROLES).map(([key, label]) => `<button type="button" data-cvs="role:${key}" aria-pressed="${role === key}">${label}</button>`).join('')
    + `<button type="button" class="role-step" data-cvs="role-step" data-dir="1" aria-label="Next (→)" title="Next (→)">›</button></span><button type="button" data-cvs="take-another">Take another</button>`;
}

async function textureCrop(ref) {
  ensureTraits(ref);
  const marked = (ref.traits.Texture || []).find(t => t.region && !isCrossed(ref, 'Texture', t.w));
  if (marked) return marked.region;
  try { const s = (await suggestSamples(ref)).find(x => x.row === 'Texture'); if (s) return { x: s.x, y: s.y, w: s.w, h: s.h }; } catch {}
  return { x: .3, y: .3, w: .4, h: .4 };
}

async function setNodeRole(id, role) {
  const node = cvsNode(id);
  if (!node || node.sample) return;
  const ref = db.refs.find(r => r.id === node.refId);
  const extra = role === 'texture' && !node.crop && ref ? { crop: await textureCrop(ref) } : {};
  cvsPersist({ ...cvs.board, nodes: cvs.board.nodes.map(n => n.id === id ? { ...n, role, ...extra } : n),
    links: cvs.board.links.map(l => l.from === id && (!l.label || Object.values(ROLES).some(r => r.toLowerCase() === l.label)) ? { ...l, label: role === 'whole' ? '' : role } : l) });
  cvsRenderAll();
  cvs.sel = new Set([id]); cvsPaintSelection(); cvsPlaceContext();
}

/** ← / → on a selected card: step through Whole, Layout, Colours, Texture, Mood, with a short slide. */
async function stepNodeRole(id, dir) {
  const node = cvsNode(id);
  if (!node?.refId || node.sample) return false;
  const keys = Object.keys(ROLES);
  const next = keys[(keys.indexOf(nodeRole(node)) + dir + keys.length) % keys.length];
  await setNodeRole(id, next);
  const el = cvs.nodeEls.get(id);
  if (el?.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    el.animate([{ transform: `translateX(${dir * 18}px)`, opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' });
  return true;
}

function takeAnother(id) {
  const node = cvsNode(id);
  if (!node) return;
  const used = new Set(cvs.board.nodes.filter(n => n.refId === node.refId && !n.sample).map(nodeRole));
  const role = ['colours', 'texture', 'layout', 'mood'].find(r => !used.has(r)) || 'colours';
  const fresh = { id: uid(), refId: node.refId, role, w: node.w || CVS_CARD_W, x: node.x + (node.w || CVS_CARD_W) + 48, y: node.y };
  cvsPersist({ ...cvs.board, nodes: [...cvs.board.nodes, fresh] });
  cvsRenderAll();
  if (role === 'texture') setNodeRole(fresh.id, 'texture');
  cvs.sel = new Set([fresh.id]); cvsPaintSelection(); cvsPlaceContext();
}

async function addPartToCanvas(part, position = null) {
  const [refId, role] = part.split('|');
  const ref = db.refs.find(r => r.id === refId);
  if (!ref || !cvs?.root?.isConnected) return;
  const fresh = { id: uid(), refId, role, w: role === 'colours' ? 240 : CVS_CARD_W, ...(role === 'texture' ? { crop: await textureCrop(ref) } : {}) };
  const spot = position || cvsFreeSpot(cvs.board, cvsViewCenter(), fresh.w, cvsEstimateHeight(fresh));
  cvsPersist({ ...cvs.board, nodes: [...cvs.board.nodes, { ...fresh, x: Math.round(spot.x), y: Math.round(spot.y) }] });
  cvsRenderAll();
  cvs.sel = new Set([fresh.id]); cvsPaintSelection();
}

function roleLinkLabel(node) {
  if (!node) return '';
  return { layout: 'gives layout', colours: 'gives colour', texture: 'gives texture', mood: 'sets mood' }[nodeRole(node)] || '';
}

// Words offered when you label a connection, like a node menu: what one card does for another.
const linkWords = ['gives layout', 'gives colour', 'gives texture', 'sets mood', 'sets light', 'pairs with', 'contrasts with', 'replaces', 'refines', 'builds on', 'leads to'];

function roleSummaryLine(nodes) {
  const parts = nodes.filter(n => n.refId).map(n => {
    const ref = db.refs.find(r => r.id === n.refId); if (!ref) return null;
    const role = nodeRole(n);
    if (role === 'whole') return null;
    const what = n.sample ? `${n.sample.w}` : '';
    return `the ${role} from "${ref.title}"${what ? ` (${what})` : ''}`;
  }).filter(Boolean);
  if (!parts.length) return '';
  return 'Take ' + (parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts.at(-1) : parts[0]) + '. Take nothing else from those images.';
}

function roleTakeLine(node) {
  const role = nodeRole(node), ref = db.refs.find(r => r.id === node.refId);
  if (!ref || role === 'whole') return '';
  if (role === 'colours') return 'Take: colours only. ' + liveTraits(ref, 'Colour').filter(t => t.c).map(t => `${t.c.toUpperCase()} ${t.w}`).join(', ');
  if (role === 'texture') { const c = node.crop || {}; return `Take: texture only (${roleWords(ref, 'Texture') || 'see crop'}). Crop x=${c.x} y=${c.y} w=${c.w} h=${c.h}.`; }
  return `Take: ${role} only (${roleWords(ref, role === 'layout' ? 'Composition' : 'Mood') || 'see image'}).`;
}

// The canvas side panel: a small image list. Each row is one reference; its chips are the parts you can take.
function partsPanelHtml(board, term) {
  const placed = new Set(board.nodes.filter(n => n.refId).map(n => n.refId + '|' + nodeRole(n)));
  const refs = db.refs.filter(ref => !term || [ref.title, ref.source, ref.kind, ref.year].join(' ').toLowerCase().includes(term));
  return refs.map(ref => {
    ensureTraits(ref);
    const sw = liveTraits(ref, 'Colour').filter(t => t.c).slice(0, 4).map(t => `<i style="background:${escape(t.c)}"></i>`).join('');
    const chip = (role, inner) => `<button type="button" class="part-chip${placed.has(ref.id + '|' + role) ? ' is-placed' : ''}" data-cvs="place-part" data-part="${escape(ref.id + '|' + role)}" draggable="true" title="${ROLES[role]} from ${escape(ref.title)}">${inner}</button>`;
    const marked = ref.photo ? traitRows.flatMap(row => (ref.traits[row] || []).filter(t => t.region && !isCrossed(ref, row, t.w)).map(t => ({ row, t }))) : [];
    return `<div class="part-row"><button type="button" class="part-thumb" data-cvs="place" data-ref-id="${escape(ref.id)}" draggable="true" title="Whole image">${organizeArt(ref)}</button>
      <div class="part-body"><strong>${escape(ref.title)}</strong><div class="part-chips">
        ${ref.photo ? chip('layout', 'Layout') + chip('colours', `<span class="part-sw">${sw}</span>Colours`) + chip('texture', 'Texture') + chip('mood', 'Mood') : ''}
        ${marked.map(({ row, t }) => `<button type="button" class="part-chip is-sample" data-cvs="place-sample" data-sample-key="${escape(sampleKey(ref.id, row, t.w))}" draggable="true" title="${escape(row)}: ${escape(t.w)}"><span class="part-crop" style="${regionArt(ref, t.region)}"></span>${escape(t.w)}</button>`).join('')}
      </div></div></div>`;
  }).join('') || '<p class="cvs-none">No matching references.</p>';
}
