/* Canvas: put anything on a board.
   - Drop files from your computer: images become picture cards, PDFs show their
     first page, anything else becomes a file card you can open.
   - Paste an image, a link or plain text.
   - Draw with the pen (P) for handwriting, arrows and circles.
   Pictures and drawings are kept with the board. The original PDF or file is kept
   in this browser (IndexedDB), so it opens from here. */

const cvsMediaKinds = node => !!(node.media || node.ink);

/* ── Files kept in this browser ─────────────────────────────────────────── */
const cvsFiles = (() => {
  let opened;
  const open = () => opened || (opened = new Promise((resolve, reject) => {
    const req = indexedDB.open('outermind-files', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }));
  const run = (mode, fn) => open().then(db_ => new Promise((resolve, reject) => {
    const tx = db_.transaction('files', mode), req = fn(tx.objectStore('files'));
    tx.oncomplete = () => resolve(req?.result);
    tx.onerror = () => reject(tx.error);
  }));
  return { put: (key, blob) => run('readwrite', s => s.put(blob, key)), get: key => run('readonly', s => s.get(key)) };
})();

/* ── Reading what was dropped or pasted ─────────────────────────────────── */
function cvsShrinkImage(file, max = 1100) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * scale)); c.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve({ src: c.toDataURL(file.type === 'image/png' && scale === 1 && file.size < 250000 ? 'image/png' : 'image/jpeg', .84), ratio: c.height / c.width });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('not an image')); };
    img.src = url;
  });
}

let cvsPdfLib;
function cvsLoadPdfLib() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return cvsPdfLib || (cvsPdfLib = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'collect-assets/pdfjs/pdf.min.js';
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'collect-assets/pdfjs/pdf.worker.min.js'; resolve(window.pdfjsLib); };
    s.onerror = () => { cvsPdfLib = null; reject(new Error('pdf.js did not load')); };
    document.head.append(s);
  }));
}

async function cvsPdfCover(file) {
  try {
    const lib = await cvsLoadPdfLib();
    const pdf = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
    const page = await pdf.getPage(1);
    const base = page.getViewport({ scale: 1 }), viewport = page.getViewport({ scale: Math.min(2, 700 / base.width) });
    const c = document.createElement('canvas'); c.width = viewport.width; c.height = viewport.height;
    await page.render({ canvasContext: c.getContext('2d'), viewport }).promise;
    return { src: c.toDataURL('image/jpeg', .8), ratio: c.height / c.width, pages: pdf.numPages };
  } catch { return null; }
}

const cvsExt = name => (String(name).match(/\.([a-z0-9]{1,6})$/i)?.[1] || 'file').toUpperCase();

async function cvsMediaFromFile(file) {
  if (file.type.startsWith('image/')) {
    try { const { src, ratio } = await cvsShrinkImage(file); return { kind: 'image', name: file.name, src, ratio }; } catch { /* fall through to a file card */ }
  }
  const key = 'f-' + uid();
  await cvsFiles.put(key, file).catch(() => {});
  const base = { name: file.name || 'File', key, type: file.type, size: file.size };
  if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
    const cover = await cvsPdfCover(file);
    return { kind: 'pdf', ...base, ...(cover || {}) };
  }
  return { kind: 'file', ...base };
}

const cvsLooksLikeUrl = text => /^https?:\/\/\S+$/i.test(text.trim());
const cvsHost = url => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; } };

/* ── Putting things on the board ────────────────────────────────────────── */
function cvsGuessHeight(item) {
  const m = item.media, w = item.w || 240;
  if (!m) return 44;
  if (m.kind === 'image') return Math.round(w * (m.ratio || .75));
  if (m.kind === 'pdf') return Math.round(w * (m.ratio || 1.3)) + 52;
  return 64;
}

// Each new thing goes to the nearest free space around where it was dropped (or the middle of the view).
function cvsPlaceAll(items, point) {
  if (!items.length || !cvs?.board) return;
  const at = point || cvsViewCenter();
  const nodes = [...cvs.board.nodes], fresh = [];
  for (const item of items) {
    const w = item.w || 240, h = cvsGuessHeight(item);
    const spot = cvsFreeSpot({ ...cvs.board, nodes }, at, w, h);
    const node = { id: uid(), x: Math.round(spot.x), y: Math.round(spot.y), ...item };
    nodes.push(node); fresh.push(node);
  }
  cvsPersist({ ...cvs.board, nodes });
  cvsRenderAll();
  cvs.sel = new Set(fresh.map(n => n.id)); cvsPaintSelection(); cvsPlaceContext();
}

async function cvsTakeTransfer(transfer, point) {
  const files = [...(transfer.files || [])];
  if (files.length) {
    cvsHintFlash(files.length === 1 ? `Adding ${files[0].name}…` : `Adding ${files.length} files…`);
    const media = [];
    for (const file of files) media.push(await cvsMediaFromFile(file));
    cvsPlaceAll(media.map(m => ({ media: m, w: m.kind === 'file' ? 220 : m.kind === 'pdf' ? 200 : 260 })), point);
    cvsHintFlash('');
    return true;
  }
  const uri = (transfer.getData('text/uri-list') || '').split('\n').find(l => l && !l.startsWith('#'));
  const text = transfer.getData('text/plain') || '';
  if (uri || cvsLooksLikeUrl(text)) {
    const url = (uri || text).trim();
    cvsPlaceAll([{ media: { kind: 'link', url, name: cvsHost(url) }, w: 240 }], point);
    return true;
  }
  if (text.trim()) {
    cvsPlaceAll([{ note: text.trim(), plain: true }], point);
    return true;
  }
  return false;
}

function cvsHintFlash(text) {
  const hint = cvs?.root?.querySelector('#cvs-hint');
  if (!hint) return;
  hint.textContent = text; hint.hidden = !text;
}

/* ── Drawing ────────────────────────────────────────────────────────────── */
const CVS_INK = '#24222b';
function cvsInkMove(drag, p) {
  const last = drag.pts.at(-1);
  if (Math.hypot(p.x - last.x, p.y - last.y) < 1.5) return;
  drag.pts.push(p);
  const temp = cvs.root.querySelector('#cvs-ink-temp');
  if (temp) { temp.hidden = false; temp.setAttribute('d', cvsInkPath(drag.pts)); }
}

function cvsInkPath(pts, ox = 0, oy = 0) {
  if (!pts.length) return '';
  const r = n => Math.round(n * 10) / 10;
  let d = `M${r(pts[0].x - ox)} ${r(pts[0].y - oy)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
    d += `Q${r(pts[i].x - ox)} ${r(pts[i].y - oy)} ${r(mx - ox)} ${r(my - oy)}`;
  }
  if (pts.length > 1) d += `L${r(pts.at(-1).x - ox)} ${r(pts.at(-1).y - oy)}`;
  return d;
}

function cvsInkEnd(drag) {
  const temp = cvs.root.querySelector('#cvs-ink-temp'); if (temp) temp.hidden = true;
  const pts = drag.pts;
  if (pts.length < 2) return;
  const pad = 4, xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad;
  const w = Math.max(...xs) - x + pad, h = Math.max(...ys) - y + pad;
  const node = { id: uid(), x: Math.round(x), y: Math.round(y), ink: { d: cvsInkPath(pts, x, y), w: Math.round(w), h: Math.round(h), color: CVS_INK }, w: Math.round(w) };
  cvsPersist({ ...cvs.board, nodes: [...cvs.board.nodes, node] });
  cvsRenderAll();
}

/* ── Drawing the cards ──────────────────────────────────────────────────── */
function cvsMediaEl(node, handles) {
  const resize = '<i class="cvs-resize" title="Drag to resize"></i>';
  if (node.ink) {
    const { d, w, h, color } = node.ink;
    return { cls: 'cvs-node cvs-ink', width: node.w || w, html: `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="Drawing"><path d="${escape(d)}" fill="none" stroke="${escape(color || CVS_INK)}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${handles}${resize}` };
  }
  const m = node.media;
  if (m.kind === 'image') return { cls: 'cvs-node cvs-ref cvs-media is-image', width: node.w || 260, html: `<div class="cvs-art"><img src="${escape(m.src)}" alt="${escape(m.name || 'Image')}" draggable="false"></div>${handles}${resize}` };
  const open = `<button type="button" class="cvs-media-open" data-cvs="open-media" data-node="${escape(node.id)}">Open</button>`;
  if (m.kind === 'pdf') return { cls: 'cvs-node cvs-ref cvs-media is-pdf', width: node.w || 200, html: `<div class="cvs-art">${m.src ? `<img src="${escape(m.src)}" alt="First page of ${escape(m.name)}" draggable="false">` : `<span class="cvs-file-mark">PDF</span>`}</div>
      <div class="cvs-caption cvs-file-caption"><span class="cvs-file-icon">PDF</span><strong>${escape(m.name)}</strong></div>${open}${handles}${resize}` };
  if (m.kind === 'link') return { cls: 'cvs-node cvs-ref cvs-media is-link', width: node.w || 240, html: `<div class="cvs-caption cvs-link-caption"><span class="cvs-file-icon">↗</span><span class="cvs-link-text"><strong>${escape(m.title || m.name)}</strong><span>${escape(m.url)}</span></span></div>${open}${handles}` };
  return { cls: 'cvs-node cvs-ref cvs-media is-file', width: node.w || 220, html: `<div class="cvs-caption cvs-file-caption"><span class="cvs-file-icon">${escape(cvsExt(m.name))}</span><span class="cvs-link-text"><strong>${escape(m.name)}</strong><span>${m.size ? Math.max(1, Math.round(m.size / 1024)) + ' KB' : ''}</span></span></div>${open}${handles}` };
}

async function cvsOpenMedia(id) {
  const node = cvsNode(id), m = node?.media;
  if (!m) return;
  if (m.kind === 'link') return window.open(m.url, '_blank', 'noopener');
  if (m.kind === 'image') return window.open(m.src, '_blank', 'noopener');
  const blob = m.key && await cvsFiles.get(m.key).catch(() => null);
  if (!blob) return cvsHintFlash('This file was added in another browser, so it can’t open here.'), setTimeout(() => cvsHintFlash(''), 2600);
  window.open(URL.createObjectURL(blob), '_blank', 'noopener');
}

// What the agent brief says about these.
function cvsMediaName(node) {
  if (node.ink) return 'Drawing';
  const m = node.media;
  return m.kind === 'link' ? m.url : m.name || 'File';
}
function cvsMediaHandoffLines(nodes) {
  const items = nodes.filter(n => n.media);
  if (!items.length) return [];
  return ['## Also on the board', '', ...items.map(n => {
    const m = n.media;
    return m.kind === 'link' ? `- Link: ${m.url}` : m.kind === 'image' ? `- Image: ${m.name || 'pasted image'}` : `- ${m.kind === 'pdf' ? 'PDF' : 'File'}: ${m.name}${m.pages ? ` (${m.pages} pages)` : ''}`;
  }), ''];
}

/* ── Paste anywhere on an open board ────────────────────────────────────── */
document.addEventListener('paste', event => {
  if (!cvs?.root?.isConnected || cvs.editing) return;
  if (event.target.closest?.('input, textarea, [contenteditable="true"]')) return;
  if (!document.querySelector('.cvs')) return;
  const data = event.clipboardData;
  if (!data) return;
  event.preventDefault();
  cvsTakeTransfer(data, null);
});
