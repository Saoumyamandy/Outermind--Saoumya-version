'use strict';
// OuterMind opens straight into the Library. The simulated desktop and the setup
// walkthrough stay available from the sidebar (Desktop, Replay setup).
(() => {
  try {
    const setupKey = 'outermind-onboarding-v8';
    const saved = JSON.parse(localStorage.getItem(setupKey) || 'null');
    if (!saved?.completed) {
      localStorage.setItem(setupKey, JSON.stringify({
        completed: true, accessibility: [], focus: ['UX/UI'],
        modules: ['references', 'flows', 'research', 'skills'],
        plan: 'Free', education: false, account: false, agents: ['Claude', 'Codex'], phone: false, sources: [],
      }));
    }
    // The library's own empty state introduces Import, so the coach marks start finished.
    if (localStorage.getItem('outermind-import-tutorial-v2') === null) localStorage.setItem('outermind-import-tutorial-v2', '0');
  } catch {
    // Without storage the app still opens; setup choices last for this tab only.
  }
})();
