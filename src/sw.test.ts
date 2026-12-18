import { describe, expect, it } from 'vitest';
import { swSource } from '../scripts/sw.mjs';

describe('service worker source', () => {
  const src = swSource(['./', 'index.html', 'assets/app-abc.js'], 'v1');
  it('uses a versioned cache and cleans old ones', () => {
    expect(src).toContain("'brush-quest-v1'");
    expect(src).toContain('caches.delete');
  });
  it('only handles same-origin GET requests inside its scope', () => {
    expect(src).toContain("req.method !== 'GET'");
    expect(src).toContain('url.origin !== self.location.origin');
    expect(src).toContain('self.registration.scope');
  });
  it('lists the files to precache and nothing cross-origin', () => {
    expect(src).toContain('"assets/app-abc.js"');
    expect(src).not.toMatch(/https?:\/\//);
  });
  it('loads pages from the network first, with the saved copy only as an offline fallback', () => {
    expect(src).toMatch(/async function page[\s\S]*await fetch\(req\)[\s\S]*catch[\s\S]*caches\.match/);
    expect(src).toContain("req.mode === 'navigate' ? page(req) : asset(req)");
  });
  it('never hands Safari a redirected response for a page', () => {
    expect(src).toContain('res.redirected');
  });
});
