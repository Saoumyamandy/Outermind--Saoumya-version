'use strict';
// Hosts the workflow canvas (built from /workflow into dist/workflow/). The canvas is mounted once
// and moved into place on each render, so a run in progress survives the app re-rendering.

let workflowEl = null;
let workflowLoading = false;

window.OM = {
  get db() { return db; },
  save: () => save(),
  show: text => show(text),
  uid: () => uid(),
  refresh: () => render(),
  goTo: next => go(next),
  openReference: id => { go('Modules'); openOrganizeReference(id); },
  pixelSrc: ref => pixelSrc(ref),
  ensurePalette: ref => ensurePalette(ref),
  moduleName: id => workspaceModules[id]?.[0] || 'All saves',
  bumpStyle: (style, change) => bumpStyle(style, change),
};

function workflowView() {
  return '<h1 class="visually-hidden" tabindex="-1">Workflows</h1><div id="om-wf-slot" class="om-wf-slot"></div>';
}

window.addEventListener('outermind:rendered', () => {
  const ws = document.getElementById('om-workspace');
  ws.classList.toggle('wf-mode', page === 'Workflows');
  const slot = document.getElementById('om-wf-slot');
  if (!slot) return;
  if (!workflowEl) { workflowEl = document.createElement('div'); workflowEl.id = 'om-wf'; }
  slot.replaceWith(workflowEl);
  if (workflowLoading) return;
  workflowLoading = true;
  workflowEl.innerHTML = '<p class="muted" style="padding:24px">Loading the canvas…</p>';
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'workflow/workflow.css'; document.head.append(css);
  import('./workflow/workflow.js')
    .then(m => { workflowEl.innerHTML = ''; m.mount(workflowEl); })
    .catch(() => { workflowEl.innerHTML = '<p class="muted" style="padding:24px">The canvas could not load. Reload the page to try again.</p>'; workflowLoading = false; });
});
