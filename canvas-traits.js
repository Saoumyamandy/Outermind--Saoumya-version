/* Canvas: click a reference card to see what's in it, around the card.
   Colours and Mood/Light on the left, Layout, Texture and Subject on the right,
   the parts you marked (samples) and your note underneath.
   Tap any trait or sample to take just that; with nothing tapped the agent
   takes the whole image. Crossed-out and hidden traits are left out. */

const cvsTraitsOpen = node => !!node?.refId && !node.sample && (!node.role || node.role === 'whole');
// Traits only show while a card is selected, so cards keep their normal spacing.
const cvsTraitPad = () => ({ side: 0, top: 0, bottom: 0 });
const CVS_TRAIT_SIDE = 0, CVS_TRAIT_TOP = 0;

const cvsPickKey = (row, w) => `${row}:${w}`;
const cvsPicked = node => new Set(node.picked || []);

function cvsTraitBits(ref) {
  ensureTraits(ref);
  return { samples: typeof markedAreas === 'function' ? markedAreas(ref) : [], note: String(ref.reason || '').trim() };
}

function cvsChip(node, row, t, ref) {
  const key = cvsPickKey(row, t.w), on = cvsPicked(node).has(key);
  return `<button type="button" class="cvs-pick${on ? ' is-on' : ''}" data-cvs="pick" data-node="${escape(node.id)}" data-key="${escape(key)}" aria-pressed="${on}" title="${on ? 'Taking this' : 'Take just this'}">${t.region ? `<b class="cvs-tcrop" style="${regionArt(ref, t.region)}"></b>` : ''}${escape(t.w)}</button>`;
}

function cvsTraitGroup(node, ref, row) {
  const items = liveTraits(ref, row);
  if (!items.length) return '';
  return `<div class="cvs-tgroup"><small>${escape(row === 'Composition' ? 'Layout' : row)}</small><span>${items.map(t => cvsChip(node, row, t, ref)).join('')}</span></div>`;
}

function cvsTraitsHtml(node) {
  const ref = db.refs.find(r => r.id === node.refId);
  if (!ref || typeof liveTraits !== 'function') return '';
  const { samples, note } = cvsTraitBits(ref);
  const picked = cvsPicked(node);
  const colours = liveTraits(ref, 'Colour');
  const colourGroup = colours.length ? `<div class="cvs-tgroup"><small>Colours</small><span class="cvs-tcolours">${colours.map(t => {
    const key = cvsPickKey('Colour', t.w), on = picked.has(key);
    return `<button type="button" class="cvs-swatch${on ? ' is-on' : ''}" data-cvs="pick" data-node="${escape(node.id)}" data-key="${escape(key)}" aria-pressed="${on}" title="${on ? 'Taking this' : 'Take just this'}"><i style="background:${escape(t.c || 'transparent')}"${t.c ? '' : ' class="is-empty"'}></i><small>${escape(t.w)}</small></button>`;
  }).join('')}</span></div>` : '';
  const left = colourGroup + ['Mood', 'Light'].map(row => cvsTraitGroup(node, ref, row)).join('');
  const right = ['Composition', 'Texture', 'Subject'].map(row => cvsTraitGroup(node, ref, row)).join('');
  const sampleRow = samples.length ? `<div class="cvs-tsamples">${samples.map(a => {
    const key = cvsPickKey('Sample', `${a.row}|${a.t.w}`), on = picked.has(key);
    return `<button type="button" class="cvs-tsample${on ? ' is-on' : ''}" data-cvs="pick" data-node="${escape(node.id)}" data-key="${escape(key)}" aria-pressed="${on}" title="${on ? 'Taking this part' : 'Take just this part'}"><b style="${regionArt(ref, a.t.region)}"></b><small>${escape(a.t.w)}</small></button>`;
  }).join('')}</div>` : '';
  const use = picked.size
    ? `<p class="cvs-tuse"><span>Taking ${picked.size} ${picked.size === 1 ? 'thing' : 'things'} from this image</span><button type="button" data-cvs="pick-clear" data-node="${escape(node.id)}">Use the whole image</button></p>`
    : `<p class="cvs-tuse"><span>Using the whole image.</span> Tap traits or parts to take just those.</p>`;
  return `<div class="cvs-traits" aria-label="What's in ${escape(ref.title)}">${left ? `<div class="cvs-tside is-left">${left}</div>` : ''}${right ? `<div class="cvs-tside is-right">${right}</div>` : ''}
    <div class="cvs-tbelow">${use}${sampleRow}${note ? `<p class="cvs-tnote">“${escape(note.length > 110 ? note.slice(0, 108) + '…' : note)}”</p>` : ''}</div></div>`;
}

function cvsTogglePick(id, key) {
  const node = cvsNode(id);
  if (!node) return;
  const picked = cvsPicked(node);
  picked.has(key) ? picked.delete(key) : picked.add(key);
  cvsPersist({ ...cvs.board, nodes: cvs.board.nodes.map(n => n.id === id ? { ...n, picked: [...picked] } : n) });
  cvsRenderAll();
}

function cvsClearPicks(id) {
  cvsPersist({ ...cvs.board, nodes: cvs.board.nodes.map(n => n.id === id ? { ...n, picked: [] } : n) });
  cvsRenderAll();
}

// The line the agent brief gets for a card where you took only some things.
function cvsPickedLine(node) {
  const picked = node.picked || [];
  if (!picked.length) return '';
  const ref = db.refs.find(r => r.id === node.refId);
  const byRow = {};
  for (const key of picked) {
    const [row, ...rest] = key.split(':'), w = rest.join(':');
    if (row === 'Sample') {
      const [srow, sw] = w.split('|');
      const t = ref?.traits?.[srow]?.find(x => x.w === sw && x.region);
      const r = t?.region;
      (byRow['Parts of the image'] ||= []).push(r ? `${sw} (crop x=${r.x.toFixed(2)} y=${r.y.toFixed(2)} w=${r.w.toFixed(2)} h=${r.h.toFixed(2)})` : sw);
    } else {
      const t = row === 'Colour' ? ref?.traits?.Colour?.find(x => x.w === w) : null;
      (byRow[row === 'Composition' ? 'Layout' : row] ||= []).push(t?.c ? `${w} ${t.c.toUpperCase()}` : w);
    }
  }
  return 'Take only: ' + Object.entries(byRow).map(([row, ws]) => `${row.toLowerCase()} ${ws.join(', ')}`).join('; ') + '. Leave the rest of this image.';
}
