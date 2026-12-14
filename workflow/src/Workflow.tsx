import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ReactFlow, Background, BackgroundVariant, Controls, Handle, Position, addEdge, useNodesState, useEdgesState, type Node, type Edge, type NodeProps, type Connection } from '@xyflow/react';
import { om, type Ref, type StyleFile, type SavedWorkflow } from './host.ts';
import { paintReference, snapToPalette, inkOf, painterReady, PAPER } from './paint.ts';
import { deltaE, hexToRgb, kmeans, loadImage, type RGB } from './color.ts';

type Kind = 'refs' | 'style' | 'prompt' | 'brush' | 'model' | 'check' | 'output';
type D = Record<string, any>;
type Renderer = 'A' | 'B';
interface Out { id: string; ref: Ref; url: string; renderer: Renderer; run: number; drift?: number; flag?: boolean; palette?: string[]; ab?: [number, number]; fixed?: boolean }

const LABEL: Record<Kind, string> = { refs: 'References', style: 'Style file', prompt: 'Prompt', brush: 'Renderer A', model: 'Renderer B', check: 'Check', output: 'Output' };
const PORTS: Record<Kind, [string | null, string | null]> = { refs: [null, 'image'], style: [null, 'style'], prompt: ['text', 'text'], brush: ['text', 'image'], model: ['text', 'image'], check: ['image', 'image'], output: ['image', null] };
const COST_PER_B = 0.04;

function starterGraph(styleId: string): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [
    { id: 'refs', type: 'om', position: { x: 0, y: 0 }, data: { kind: 'refs', module: 'references', count: 12 } },
    { id: 'style', type: 'om', position: { x: 300, y: 0 }, data: { kind: 'style', styleId } },
    { id: 'prompt', type: 'om', position: { x: 150, y: 210 }, data: { kind: 'prompt', text: 'Loose watercolour on warm paper. Keep the subject readable.' } },
    { id: 'A', type: 'om', position: { x: 0, y: 430 }, data: { kind: 'brush', detail: 45, transparency: 60, softness: 35, seed: 1000 + Math.floor(Math.random() * 9000), locked: true } },
    { id: 'B', type: 'om', position: { x: 300, y: 430 }, data: { kind: 'model' } },
    { id: 'check', type: 'om', position: { x: 150, y: 640 }, data: { kind: 'check', threshold: 2.2 } },
    { id: 'output', type: 'om', position: { x: 150, y: 820 }, data: { kind: 'output' } },
  ];
  const edges: Edge[] = [['refs', 'prompt'], ['style', 'prompt'], ['prompt', 'A'], ['prompt', 'B'], ['A', 'check'], ['B', 'check'], ['check', 'output']]
    .map(([s, t]) => ({ id: `${s}-${t}`, source: s, target: t, type: 'smoothstep' }));
  return { nodes, edges };
}

interface Ctx { refs: Ref[]; styles: StyleFile[]; outputs: Out[]; patch: (id: string, d: D) => void; moduleName: (id: string) => string }
const C = createContext<Ctx>(null as never);

function Swatches({ colors }: { colors?: string[] }) {
  return colors?.length ? <span className="wf-sw">{colors.map(c => <i key={c} style={{ background: c }} title={c} />)}</span> : null;
}

function inputRefs(refs: Ref[], d: D): Ref[] {
  const pool = refs.filter(r => r.photo && r.capture !== 'Workflow output');
  const list = d.ids?.length ? pool.filter(r => d.ids.includes(r.id)) : pool.filter(r => !d.module || r.moduleId === d.module);
  return list.slice(0, d.count ?? 12);
}

function OmNode({ id, data, selected }: NodeProps) {
  const d = data as D; const kind = d.kind as Kind;
  const { refs, styles, outputs, patch, moduleName } = useContext(C);
  const [inP, outP] = PORTS[kind];
  let title = ''; let body: React.ReactNode = null;
  if (kind === 'refs') { const list = inputRefs(refs, d); title = d.ids?.length ? 'Picked saves' : moduleName(d.module); body = <><div className="wf-thumbs">{list.slice(0, 5).map(r => <img key={r.id} src={r.photo} alt="" referrerPolicy="no-referrer" />)}</div><span className="wf-muted">{list.length} saves from your library</span></>; }
  if (kind === 'style') { const s = styles.find(x => x.id === d.styleId); title = s?.name ?? 'No style file'; body = s ? <><Swatches colors={s.palette} /><span className="wf-muted">{s.avoid.length ? `Avoids ${s.avoid.slice(0, 2).join(', ').toLowerCase()}` : 'No avoid list yet'}</span></> : <span className="wf-muted">Make one in Style files, or the palette comes from the saves.</span>; }
  if (kind === 'prompt') { title = 'Prompt'; body = <textarea className="nodrag wf-text" aria-label="Prompt text" value={d.text} onChange={e => patch(id, { text: e.target.value })} />; }
  if (kind === 'brush') { title = 'p5.brush watercolour'; body = <span className="wf-muted">Seed {d.seed}{d.locked ? ' · locked' : ''} · detail {d.detail} · softness {d.softness}</span>; }
  if (kind === 'model') { title = 'Watercolour, image model'; body = <span className="wf-muted">Gemini image model via Vercel AI Gateway. Varies run to run.</span>; }
  if (kind === 'check') { title = 'Consistency check'; body = <span className="wf-muted">Flags outputs whose colours drift from the rest of the set.</span>; }
  if (kind === 'output') { title = 'Back to Library'; const o = outputs.filter(x => x.renderer === 'A' && x.run === 0).slice(0, 5); body = o.length ? <div className="wf-thumbs">{o.map(x => <img key={x.id} src={x.url} alt="" />)}</div> : <span className="wf-muted">Kept outputs return to your Library with their trail.</span>; }
  return (
    <div className={`wf-node ${selected ? 'is-selected' : ''}`}>
      {inP && <Handle type="target" position={Position.Top} className={`wf-port ${inP}`} />}
      <small>{LABEL[kind]}</small><strong>{title}</strong>{body}
      {outP && <Handle type="source" position={Position.Bottom} className={`wf-port ${outP}`} />}
    </div>
  );
}
const nodeTypes = { om: OmNode };

export default function Workflow() {
  const host = om();
  const [tick, setTick] = useState(0);
  const refresh = () => setTick(t => t + 1);
  const db = host.db;
  if (!Array.isArray(db.workflows)) db.workflows = [];
  const refs = db.refs; const styles = db.styles || [];
  const [wfId, setWfId] = useState<string>(() => db.workflows![0]?.id || '');
  const wf = db.workflows.find(w => w.id === wfId);

  const createWorkflow = () => {
    const g = starterGraph(styles[0]?.id || '');
    const w: SavedWorkflow = { id: host.uid(), name: 'Watercolour set', nodes: g.nodes, edges: g.edges, version: 1, updated: new Date().toISOString() };
    db.workflows!.push(w); host.save(); setWfId(w.id);
  };
  if (!wf) return (
    <div className="wf-empty">
      <h1>Workflows</h1>
      <p>A workflow is a process you can see, change and run again: your saves, a style file, a prompt, a renderer and a check. Build it on the canvas or by talking.</p>
      <button type="button" className="primary" onClick={createWorkflow}>New workflow</button>
      {!refs.some(r => r.photo) && <p className="wf-muted">Your Library has no images yet. Import from Pinterest first.</p>}
    </div>
  );
  return <Canvas key={wf.id} wf={wf} refs={refs} styles={styles} tick={tick} refresh={refresh} all={db.workflows} onPick={setWfId} onNew={createWorkflow} />;
}

function Canvas({ wf, refs, styles, refresh, all, onPick, onNew }: { wf: SavedWorkflow; refs: Ref[]; styles: StyleFile[]; tick: number; refresh: () => void; all: SavedWorkflow[]; onPick: (id: string) => void; onNew: () => void }) {
  const host = om();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>(wf.nodes as Node[]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(wf.edges as Edge[]);
  const [sel, setSel] = useState<string | null>(null);
  const [tab, setTab] = useState<'talk' | 'nodes'>('talk');
  const [tray, setTray] = useState<'outputs' | 'compare' | 'batch'>('outputs');
  const [outputs, setOutputs] = useState<Out[]>([]);
  const outRef = useRef<Out[]>([]); useEffect(() => { outRef.current = outputs; }, [outputs]);
  const [busy, setBusy] = useState('');
  const [progress, setProgress] = useState(0);
  const [confirm, setConfirm] = useState<null | { count: number; go: (includeB: boolean) => void }>(null);
  const [keepOpen, setKeepOpen] = useState(false);
  const [compared, setCompared] = useState(false);
  const [msgs, setMsgs] = useState<{ me: boolean; text: string }[]>([
    { me: false, text: `This workflow paints your saves as watercolour. A is p5.brush: it uses only your locked colours and gives the same picture every run. B is an image model: more painterly, different every run.\n\nTry "compare", "run all", "softer", "use style …", or describe a change.` },
  ]);
  const [input, setInput] = useState('');
  const centre = useRef<[number, number] | null>(null);
  const chatEnd = useRef<HTMLDivElement>(null);
  useEffect(() => { chatEnd.current?.scrollIntoView({ block: 'end' }); }, [msgs]);

  // Save the graph whenever it changes.
  useEffect(() => { wf.nodes = nodes; wf.edges = edges; wf.updated = new Date().toISOString(); host.save(); }, [nodes, edges]);

  const patch = useCallback((id: string, d: D) => setNodes(ns => ns.map(n => (n.id === id ? { ...n, data: { ...n.data, ...d } } : n))), [setNodes]);
  const byKind = (k: Kind) => nodes.find(n => (n.data as D).kind === k);
  const data = (k: Kind) => (byKind(k)?.data ?? {}) as D;
  const onConnect = useCallback((c: Connection) => setEdges(es => addEdge({ ...c, type: 'smoothstep' }, es)), [setEdges]);

  const style = styles.find(s => s.id === data('style').styleId);
  const list = inputRefs(refs, data('refs'));

  async function resolvePalette(): Promise<string[]> {
    if (style?.palette.length) return style.palette;
    const all: RGB[] = [];
    for (const r of list.slice(0, 12)) for (const c of await host.ensurePalette(r)) if (deltaE(c, PAPER) > 12) all.push(hexToRgb(c));
    return kmeans(all, 5, 12);
  }
  const params = () => { const a = data('brush'); return { detail: a.detail ?? 40, transparency: a.transparency ?? 70, softness: a.softness ?? 55, seed: a.locked ? a.seed : Math.floor(Math.random() * 1e6), lines: a.lines !== false && !style?.avoid.some(x => /outline|line/i.test(x)) }; };

  async function referenceImage(r: Ref) {
    const img = await loadImage(host.pixelSrc(r));
    const scale = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  }

  async function runA(r: Ref, palette: string[], run: number): Promise<Out> {
    let url = await paintReference(host.pixelSrc(r), palette, params(), r.id);
    const fixed = !!style?.snap?.includes(r.id);
    if (fixed) url = await snapToPalette(url, palette);
    return { id: `A-${r.id}-${run}`, ref: r, url, renderer: 'A', run, fixed };
  }
  async function runB(r: Ref, palette: string[], run: number): Promise<Out> {
    const res = await fetch('/api/render', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: await referenceImage(r), palette, keep: style?.keep, avoid: style?.avoid, note: data('prompt').text }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.error || 'The image model failed.');
    return { id: `B-${r.id}-${run}`, ref: r, url: body.image, renderer: 'B', run };
  }

  async function annotate(listOut: Out[], threshold: number, fixedCentre?: [number, number]) {
    for (const o of listOut) { const k = await inkOf(o.url); o.palette = k.palette; o.ab = k.ab; }
    const med = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)] ?? 0; };
    const c: [number, number] = fixedCentre ?? [med(listOut.map(o => o.ab![0])), med(listOut.map(o => o.ab![1]))];
    if (!fixedCentre) centre.current = c;
    listOut.forEach(o => { o.drift = Math.hypot(o.ab![0] - c[0], o.ab![1] - c[1]); });
    const typical = Math.max(2, med(listOut.map(o => o.drift ?? 0)));
    listOut.forEach(o => { o.flag = !o.fixed && (o.drift ?? 0) > Math.max(typical * threshold, 9); });
    return listOut;
  }

  const say = (text: string, me = false) => setMsgs(m => [...m, { me, text }]);
  const threshold = () => data('check').threshold ?? 2.2;

  async function runSet(kind: 'few' | 'compare' | 'all', includeB = true) {
    if (!list.length) { say('There are no images in this input. Import from Pinterest, or change the References node.'); return []; }
    const palette = await resolvePalette();
    const hasB = includeB && !!byKind('model');
    const jobs: (() => Promise<Out>)[] = [];
    if (kind === 'few') list.slice(0, 3).forEach(r => jobs.push(() => runA(r, palette, 0)));
    if (kind === 'all') list.forEach(r => jobs.push(() => runA(r, palette, 0)));
    if (kind === 'compare') {
      for (const run of [0, 1]) list.slice(0, 3).forEach(r => jobs.push(() => runA(r, palette, run)));
      if (hasB) for (const run of [0, 1]) list.slice(0, 3).forEach(r => jobs.push(() => runB(r, palette, run)));
    }
    setBusy(kind === 'all' ? `Painting ${list.length} saves` : kind === 'compare' ? 'Comparing A and B' : 'Painting 3 saves'); setProgress(0);
    setTray(kind === 'compare' ? 'compare' : kind === 'all' ? 'batch' : 'outputs');
    const done: Out[] = []; const errors: string[] = [];
    for (const [i, job] of jobs.entries()) {
      try { done.push(await job()); } catch (e) { errors.push((e as Error).message); }
      setProgress((i + 1) / jobs.length); if (i % 3 === 2) setOutputs([...done]);
    }
    const res = await annotate(done, threshold());
    setOutputs(res); outRef.current = res; setBusy('');
    if (errors.length) say(`${errors.length} render${errors.length === 1 ? '' : 's'} failed: ${[...new Set(errors)].join(' ')}`);
    if (kind === 'compare') setCompared(true);
    return res;
  }

  function askB(go: (includeB: boolean) => void) {
    if (!byKind('model')) return go(false);
    setConfirm({ count: Math.min(3, list.length) * 2, go });
  }

  const sameRuns = (o: Out[], r: Renderer) => { const g = new Map<string, string[]>(); o.filter(x => x.renderer === r).forEach(x => g.set(x.ref.id, [...(g.get(x.ref.id) ?? []), x.url])); return [...g.values()].length > 0 && [...g.values()].every(u => u.every(x => x === u[0])); };

  async function compare() {
    askB(async includeB => {
      const res = await runSet('compare', includeB);
      const aSame = sameRuns(res, 'A'), bSame = sameRuns(res, 'B');
      say(`Done. A: ${aSame ? 'identical on both runs' : 'runs differ'}. ${res.some(o => o.renderer === 'B') ? `B: ${bSame ? 'identical' : 'different every run'}. ` : ''}${res.filter(o => o.flag).length} output(s) drifted from the set.`);
    });
  }
  async function runAll() {
    const res = await runSet('all');
    const f = res.filter(o => o.flag);
    say(`${res.length - f.length} of ${res.length} sit together as one set.${f.length ? ` Drifted: ${f.map(o => o.ref.title).join(', ')}. Fix them in the Batch tab.` : ''}`);
  }

  async function fix(o: Out) {
    const palette = await resolvePalette();
    const url = await snapToPalette(o.url, palette);
    const [f] = await annotate([{ ...o, url, fixed: true }], 99, centre.current ?? undefined); f.flag = false;
    setOutputs(os => os.map(x => (x.id === o.id ? f : x)));
    if (style) { style.snap = [...new Set([...(style.snap || []), o.ref.id])]; host.bumpStyle(style, `Snap “${o.ref.title}” to the locked palette on every run`); }
    host.show(style ? 'Fixed. The style file will apply this fix on every run.' : 'Fixed for this run.');
    refresh();
  }

  function keep(renderer: Renderer) {
    const chosen = outputs.filter(o => o.renderer === renderer && o.run === 0);
    const p = params();
    const records = chosen.map(o => ({
      id: host.uid(), title: `${o.ref.title}, watercolour`, kind: 'Image', photo: o.url, source: 'OuterMind workflow',
      credit: `Painted from “${o.ref.title}”${o.ref.credit ? ` (${o.ref.credit})` : ''}`,
      sourceContext: `${wf.name} · ${renderer === 'A' ? `p5.brush, seed ${p.seed}` : 'image model'}${style ? ` · ${style.name} ${style.versions.at(-1)?.v ?? ''}` : ''}`,
      sourceUrl: o.ref.sourceUrl, reason: '', capture: 'Workflow output', linked: [o.ref.id], moduleId: 'references', collectedAt: new Date().toISOString(), palette: o.palette,
    }));
    host.db.refs = [...records, ...host.db.refs];
    if (compared && style) {
      const lesson = renderer === 'A' ? 'Image-model renders: colours and layout change on every run' : 'Procedural renders: too even and repetitive for this project';
      if (!style.avoid.includes(lesson)) { style.avoid = [...style.avoid, lesson]; host.bumpStyle(style, `Learned from your pick: avoid ${lesson.toLowerCase()}`); }
    }
    wf.version += 1;
    if (!host.save()) { host.show('Your browser storage is full, so the outputs were not kept.'); return; }
    host.show(`Kept ${records.length} outputs in your Library, linked to the saves they came from.`);
    setKeepOpen(false); refresh(); host.refresh();
  }

  // ----- build by talking -----
  async function talk(text: string) {
    const t = text.toLowerCase().trim();
    say(text, true);
    const a = byKind('brush');
    const num = Number((t.match(/(\d{1,3})/) ?? [])[1]);
    const setA = (k: string, v: number) => { if (a) { patch(a.id, { [k]: Math.max(0, Math.min(100, v)) }); setSel(a.id); } };
    if (/^(help|\?)/.test(t)) return say('Try: compare · run · run all · softer · more detail · transparency 60 · lock seed · new seed · use style <name> · only <n> saves · add image model · remove image model · explain. Anything else goes into the prompt.');
    if (/compare/.test(t)) return compare();
    if (/run (all|everything|the set)|batch/.test(t)) return runAll();
    if (/^run|^go$|try it/.test(t)) { await runSet('few'); return say('Painted the first 3. Say "run all" for the whole set.'); }
    if (/soft/.test(t)) { setA('softness', num || (a?.data as D)?.softness + 15); return say('Softer edges on A.'); }
    if (/detail|grain|texture/.test(t)) { setA('detail', num || (a?.data as D)?.detail + 15); return say('More paper grain and detail on A.'); }
    if (/transparen|lighter|wash/.test(t)) { setA('transparency', num || (a?.data as D)?.transparency + 10); return say('Lighter washes on A.'); }
    if (/unlock seed/.test(t)) { if (a) patch(a.id, { locked: false }); return say('Seed unlocked. A will now vary every run, like an image model.'); }
    if (/lock seed|same every/.test(t)) { if (a) patch(a.id, { locked: true }); return say('Seed locked. Same input, same picture.'); }
    if (/new seed|reroll/.test(t)) { if (a) patch(a.id, { seed: 1000 + Math.floor(Math.random() * 9000), locked: true }); return say('New seed, still locked.'); }
    if (/use style|style file/.test(t)) {
      const s = styles.find(x => t.includes(x.name.toLowerCase())) ?? styles[0];
      const n = byKind('style');
      if (!s) return say('You have no style files yet. Crop a few saves, then make one in Style files.');
      if (n) patch(n.id, { styleId: s.id });
      return say(`Locked to ${s.name}: ${s.palette.length} colours, ${s.avoid.length} things to avoid.`);
    }
    if (/only (\d+)|(\d+) saves/.test(t) && num) { const n = byKind('refs'); if (n) patch(n.id, { count: num }); return say(`Input set to ${num} saves.`); }
    if (/add .*(image|model|gemini)/.test(t)) { if (!byKind('model')) addNode('model'); return say('Added the image model as Renderer B.'); }
    if (/remove .*(image|model|b\b)/.test(t)) { const n = byKind('model'); if (n) { setNodes(ns => ns.filter(x => x.id !== n.id)); setEdges(es => es.filter(e => e.source !== n.id && e.target !== n.id)); } return say('Removed Renderer B.'); }
    if (/explain|what does/.test(t)) return say(`Takes ${list.length} saves, locks colours to ${style ? style.name : 'the saves’ own palette'}, paints them with ${[byKind('brush') && 'p5.brush (A)', byKind('model') && 'an image model (B)'].filter(Boolean).join(' and ')}, checks the set for colour drift, and keeps what you choose in the Library.`);
    const p = byKind('prompt');
    if (p) { patch(p.id, { text: `${(p.data as D).text} ${text}`.trim() }); setSel(p.id); }
    say(`Added to the prompt: "${text}".`);
  }

  function addNode(kind: Kind) {
    const existing = byKind(kind); if (existing && kind !== 'refs') { setSel(existing.id); return; }
    const id = `${kind}-${Date.now().toString(36)}`;
    const defaults: Record<Kind, D> = { refs: { module: 'references', count: 12 }, style: { styleId: styles[0]?.id || '' }, prompt: { text: '' }, brush: { detail: 40, transparency: 60, softness: 35, seed: 4242, locked: true }, model: {}, check: { threshold: 2.2 }, output: {} };
    setNodes(ns => [...ns, { id, type: 'om', position: { x: 520, y: 300 + ns.length * 16 }, data: { kind, ...defaults[kind] } }]);
    const pr = byKind('prompt');
    if (pr && (kind === 'brush' || kind === 'model')) setEdges(es => [...es, { id: `${pr.id}-${id}`, source: pr.id, target: id, type: 'smoothstep' }]);
    setSel(id);
  }

  const selNode = nodes.find(n => n.id === sel); const sd = (selNode?.data ?? {}) as D; const sk = sd.kind as Kind | undefined;
  const flagged = outputs.filter(o => o.flag);
  const modules = [...new Set(refs.filter(r => r.photo).map(r => r.moduleId || ''))].filter(Boolean);
  const ctx = useMemo(() => ({ refs, styles, outputs, patch, moduleName: host.moduleName }), [refs, styles, outputs, patch]);

  return (
    <C.Provider value={ctx}>
      <div className="wf">
        <header className="wf-bar">
          <label className="wf-visually-hidden" htmlFor="wf-pick">Workflow</label>
          <select id="wf-pick" value={wf.id} onChange={e => (e.target.value === '__new' ? onNew() : onPick(e.target.value))}>
            {all.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}<option value="__new">+ New workflow</option>
          </select>
          <input className="wf-name" aria-label="Workflow name" defaultValue={wf.name} onBlur={e => { wf.name = e.target.value.trim() || 'Untitled workflow'; host.save(); refresh(); }} />
          <span className="wf-tag">v{wf.version}</span>
          <span className="wf-grow" />
          <button type="button" disabled={!!busy} onClick={async () => { await runSet('few'); }}>Run on 3</button>
          <button type="button" disabled={!!busy} onClick={compare}>Compare A and B</button>
          <button type="button" disabled={!!busy} onClick={runAll}>Run all {list.length}</button>
          <button type="button" className="primary" disabled={!!busy || !outputs.length} onClick={() => setKeepOpen(true)}>Keep</button>
        </header>
        <div className="wf-body">
          <div className="wf-left" role="complementary" aria-label="Build">
            <div className="wf-tabs" role="tablist"><button role="tab" aria-selected={tab === 'talk'} onClick={() => setTab('talk')}>Build by talking</button><button role="tab" aria-selected={tab === 'nodes'} onClick={() => setTab('nodes')}>Nodes</button></div>
            {tab === 'talk' ? <>
              <div className="wf-chat" aria-live="polite">{msgs.map((m, i) => <p key={i} className={m.me ? 'me' : ''}>{m.text}</p>)}{busy && <p>{busy}…</p>}<div ref={chatEnd} /></div>
              <form className="wf-say" onSubmit={e => { e.preventDefault(); if (input.trim() && !busy) { talk(input.trim()); setInput(''); } }}>
                <input aria-label="Describe a change" placeholder='Describe a change, or "help"' value={input} onChange={e => setInput(e.target.value)} />
                <button type="submit" disabled={!!busy}>Send</button>
              </form>
              <div className="wf-chips">{['compare', 'softer', 'more detail', 'run all'].map(c => <button key={c} type="button" disabled={!!busy} onClick={() => talk(c)}>{c}</button>)}</div>
            </> : <div className="wf-palette">
              {([['Inputs', [['refs', 'References from your Library'], ['style', 'Style file'], ['prompt', 'Prompt']]], ['Renderers', [['brush', 'p5.brush watercolour'], ['model', 'Image model (AI Gateway)']]], ['Checks', [['check', 'Consistency check'], ['output', 'Back to Library']]]] as [string, [Kind, string][]][]).map(([h, items]) =>
                <div key={h}><small>{h}</small>{items.map(([k, l]) => <button key={k} type="button" onClick={() => addNode(k)}>{l}</button>)}</div>)}
            </div>}
          </div>
          <section className="wf-canvas">
            <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect}
              onNodeClick={(_, n) => setSel(n.id)} onPaneClick={() => setSel(null)} fitView fitViewOptions={{ padding: 0.2 }} minZoom={0.3} maxZoom={1.5} proOptions={{ hideAttribution: true }}>
              <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color="#d4d4d4" />
              <Controls showInteractive={false} position="bottom-left" />
            </ReactFlow>
            {(outputs.length > 0 || busy) && <div className="wf-tray">
              <div className="wf-tray-head">
                <div className="wf-tabs">{(['outputs', 'compare', 'batch'] as const).map(t => <button key={t} type="button" aria-selected={tray === t} onClick={() => setTray(t)}>{t === 'outputs' ? 'Outputs' : t === 'compare' ? 'Compare' : `Batch${flagged.length ? ` · ${flagged.length} drifted` : ''}`}</button>)}</div>
                {busy ? <div className="wf-progress"><span>{busy}</span><i style={{ width: `${progress * 100}%` }} /></div> : <span className="wf-muted">{painterReady() ? 'p5.brush on WebGL2' : 'WebGL2 is off: A uses a simple fallback'}</span>}
              </div>
              {tray === 'outputs' && <div className="wf-grid">{outputs.map(o => <figure key={o.id} className={o.flag ? 'is-flagged' : ''}><img src={o.url} alt={`${o.ref.title}, renderer ${o.renderer}`} /><figcaption>{o.renderer} · {o.ref.title}</figcaption></figure>)}</div>}
              {tray === 'compare' && <CompareView outputs={outputs} />}
              {tray === 'batch' && <div className="wf-batch">
                <p>{outputs.filter(o => !o.flag).length} of {outputs.length} sit together as one set. Settings, seed and colours are locked.</p>
                {flagged.map(o => <div key={o.id} className="wf-flag"><img src={o.url} alt="" /><div><strong>{o.ref.title} drifted</strong><span className="wf-muted">Its colours sit outside the rest of the set.</span><Swatches colors={o.palette} /></div>
                  <button type="button" className="primary" onClick={() => fix(o)}>Snap to palette</button><button type="button" onClick={() => setOutputs(os => os.map(x => (x.id === o.id ? { ...x, flag: false } : x)))}>Keep as is</button></div>)}
                <div className="wf-grid">{outputs.map(o => <figure key={o.id} className={o.flag ? 'is-flagged' : ''}><img src={o.url} alt={o.ref.title} /><figcaption>{o.fixed ? 'Fixed · ' : ''}{o.ref.title}</figcaption></figure>)}</div>
              </div>}
            </div>}
          </section>
          <div className="wf-right" role="complementary" aria-label="Node settings">
            {!selNode && <><small>Workflow</small><strong>{wf.name}</strong><p className="wf-muted">{nodes.length} nodes. Select a node to change it, drag between ports to wire it, or describe a change on the left.</p></>}
            {selNode && sk === 'refs' && <><small>References</small><strong>What goes in</strong>
              <label>From<select value={sd.module} onChange={e => patch(selNode.id, { module: e.target.value, ids: [] })}>{modules.map(m => <option key={m} value={m}>{host.moduleName(m)}</option>)}</select></label>
              <label>How many<input type="range" min={1} max={Math.max(1, refs.filter(r => r.photo && r.moduleId === sd.module).length)} value={sd.count} onChange={e => patch(selNode.id, { count: +e.target.value })} /><span>{sd.count}</span></label>
              <div className="wf-thumbs big">{list.map(r => <img key={r.id} src={r.photo} alt={r.title} title={r.title} referrerPolicy="no-referrer" />)}</div></>}
            {selNode && sk === 'style' && <><small>Style file</small>
              <label>Use<select value={sd.styleId} onChange={e => patch(selNode.id, { styleId: e.target.value })}><option value="">None: colours from the saves</option>{styles.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
              {style && <><Swatches colors={style.palette} /><small>Keep</small>{style.keep.map(k => <span key={k}>{k}</span>)}<small>Avoid</small>{style.avoid.map(k => <span key={k}>{k}</span>)}<small>Versions</small><span>{style.versions.at(-1)?.v}: {style.versions.at(-1)?.change}</span></>}
              <button type="button" onClick={() => host.goTo('Styles')}>Open Style files</button></>}
            {selNode && sk === 'prompt' && <><small>Prompt</small><label>Free text<textarea value={sd.text} onChange={e => patch(selNode.id, { text: e.target.value })} rows={6} /></label><p className="wf-muted">Renderer B gets this text, the locked colours, and the style file’s keep and avoid lists. Renderer A gets the colours.</p></>}
            {selNode && sk === 'brush' && <><small>Renderer A</small><strong>p5.brush watercolour</strong>
              {(['detail', 'transparency', 'softness'] as const).map(k => <label key={k}>{k[0].toUpperCase() + k.slice(1)} <span>{sd[k]}</span><input type="range" min={0} max={100} value={sd[k]} onChange={e => patch(selNode.id, { [k]: +e.target.value })} /></label>)}
              <label className="wf-check"><input type="checkbox" checked={sd.lines !== false} onChange={e => patch(selNode.id, { lines: e.target.checked })} /> Pencil lines on the darkest shapes</label>
              <div className="wf-seed"><span>Seed {sd.seed}</span><button type="button" onClick={() => patch(selNode.id, { locked: !sd.locked })}>{sd.locked ? 'Locked' : 'Unlocked'}</button></div>
              <p className="wf-muted">Same saves, settings and seed give the same pictures every time.</p><small>Credit</small><span>p5.brush by Alejandro Campos Uribe, MIT licence</span></>}
            {selNode && sk === 'model' && <><small>Renderer B</small><strong>Watercolour, image model</strong><p className="wf-muted">Sends each save, your colours and your prompt to Google’s Gemini image model through Vercel AI Gateway. About ${COST_PER_B.toFixed(2)} per image from your Gateway credits. You confirm before each run.</p></>}
            {selNode && sk === 'check' && <><small>Consistency check</small><label>Sensitivity <span>{(sd.threshold ?? 2.2).toFixed(1)}×</span><input type="range" min={14} max={40} value={Math.round((sd.threshold ?? 2.2) * 10)} onChange={e => patch(selNode.id, { threshold: +e.target.value / 10 })} /></label><p className="wf-muted">An output is flagged when its colours sit much further from the set than the typical output.</p></>}
            {selNode && sk === 'output' && <><small>Output</small><p className="wf-muted">Kept outputs go to your Library with the workflow, seed and style file that made them, linked to their source saves.</p></>}
          </div>
        </div>
      </div>
      {confirm && <div className="wf-modal" role="dialog" aria-modal="true" aria-labelledby="wf-confirm-title"><div>
        <h2 id="wf-confirm-title">Run the image model?</h2>
        <p>Renderer B will make {confirm.count} images through Vercel AI Gateway, about ${(confirm.count * COST_PER_B).toFixed(2)} from your Gateway credits. Renderer A runs in your browser at no cost.</p>
        <div className="wf-row"><button type="button" className="primary" onClick={() => { const go = confirm.go; setConfirm(null); go(true); }}>Run both</button>
          <button type="button" onClick={() => { const go = confirm.go; setConfirm(null); go(false); }}>Only A</button>
          <button type="button" onClick={() => setConfirm(null)}>Cancel</button></div></div></div>}
      {keepOpen && <div className="wf-modal" role="dialog" aria-modal="true" aria-labelledby="wf-keep-title"><div>
        <h2 id="wf-keep-title">Keep which set?</h2>
        <p>The outputs go to your Library, each linked to the save it came from, with the workflow, seed and style file noted.{compared && style ? ' The option you don’t pick is added to the style file’s avoid list.' : ''}</p>
        <div className="wf-keep">{(['A', 'B'] as Renderer[]).filter(r => outputs.some(o => o.renderer === r && o.run === 0)).map(r => <button key={r} type="button" onClick={() => keep(r)}>
          <span className="wf-thumbs">{outputs.filter(o => o.renderer === r && o.run === 0).slice(0, 4).map(o => <img key={o.id} src={o.url} alt="" />)}</span>
          <strong>Keep {r === 'A' ? 'p5.brush' : 'image model'} ({outputs.filter(o => o.renderer === r && o.run === 0).length})</strong></button>)}</div>
        <button type="button" onClick={() => setKeepOpen(false)}>Not now</button></div></div>}
    </C.Provider>
  );
}

function CompareView({ outputs }: { outputs: Out[] }) {
  return <div className="wf-compare">{(['A', 'B'] as Renderer[]).map(r => {
    const items = outputs.filter(o => o.renderer === r);
    if (!items.length) return <div key={r} className="wf-col"><strong>{r === 'A' ? 'A · p5.brush' : 'B · image model'}</strong><p className="wf-muted">{r === 'B' ? 'Not run. Add Renderer B and compare again.' : 'Not run.'}</p></div>;
    const refsIn = [...new Map(items.map(o => [o.ref.id, o.ref])).values()];
    const same = refsIn.every(ref => { const u = items.filter(o => o.ref.id === ref.id).map(o => o.url); return u.every(x => x === u[0]); });
    const avg = items.reduce((s, o) => s + (o.drift ?? 0), 0) / items.length;
    return <div key={r} className="wf-col">
      <div className="wf-row"><strong>{r === 'A' ? 'A · p5.brush' : 'B · image model'}</strong><span className="wf-tag">{same ? 'Identical across runs' : 'Changes every run'}</span></div>
      {refsIn.map(ref => <div key={ref.id} className="wf-cmp-row"><img src={ref.photo} alt="" referrerPolicy="no-referrer" title="Source" />{items.filter(o => o.ref.id === ref.id).map(o => <img key={o.id} src={o.url} alt={`Run ${o.run + 1}`} className={o.flag ? 'is-flagged' : ''} />)}</div>)}
      <table><tbody>
        <tr><th>Same input, two runs</th><td>{same ? 'Identical' : 'Different'}</td></tr>
        <tr><th>Colour spread in the set</th><td>{avg.toFixed(1)} ΔE</td></tr>
        <tr><th>Fixing one detail</th><td>{r === 'A' ? 'Move a slider' : 'Re-prompt and hope'}</td></tr>
        <tr><th>Running the whole set</th><td>{r === 'A' ? 'Free, in your browser' : `About $${COST_PER_B.toFixed(2)} per image`}</td></tr>
      </tbody></table></div>;
  })}</div>;
}
