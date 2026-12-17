import { defineConfig, type Plugin } from 'vitest/config';
import { CSP } from './scripts/csp.mjs';
import { serviceWorker } from './scripts/sw.mjs';

/** Adds the Content Security Policy to the production build only (dev needs inline HMR scripts). */
function csp(): Plugin {
  return {
    name: 'brush-quest-csp',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
      { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' },
    ],
  };
}

// GitHub Pages serves the site at /brush-quest/.
export default defineConfig({
  base: '/brush-quest/',
  plugins: [csp(), serviceWorker()],
  // Preact's automatic JSX runtime, without a plugin (fewer dependencies to trust).
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  test: { environment: 'node', css: { include: /.+/ } },
});
