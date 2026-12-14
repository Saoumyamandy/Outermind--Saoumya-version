'use strict';
// Runs last: open the OuterMind window, full size, unless the URL asks for the desktop.
(() => {
  if (location.hash === '#desktop') return;
  const workspace = document.getElementById('om-workspace');
  document.querySelector('.om-launch-shortcut')?.click();
  workspace?.classList.add('window-zoomed');
  const zoom = workspace?.querySelector('[data-window="zoom"]');
  if (zoom) { zoom.setAttribute('aria-pressed', 'true'); zoom.title = 'Restore window size'; }
})();
