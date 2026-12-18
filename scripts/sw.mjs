import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

/** Source of the service worker. Only same-origin files from the build are cached, in a versioned cache. */
export function swSource(files, version) {
  return `// Generated at build time. Do not edit.
const CACHE = 'brush-quest-${version}';
const FILES = ${JSON.stringify(files)};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('brush-quest-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Safari refuses a redirected response for a page load, so copy it into a plain one.
function clean(res) {
  if (!res || !res.redirected) return res;
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

// Pages: try the network first so a normal tab always gets the newest app; fall back to the saved copy offline.
async function page(req) {
  try {
    return clean(await fetch(req));
  } catch {
    const saved = (await caches.match('./')) || (await caches.match('index.html'));
    return saved ? clean(saved) : Response.error();
  }
}

// Files from the build never change (their names hold a hash), so the saved copy is used first.
async function asset(req) {
  const hit = await caches.match(req, { ignoreSearch: true, ignoreVary: true });
  return hit || fetch(req);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  // Never touch anything that is not a same-origin GET inside our own scope.
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  event.respondWith(req.mode === 'navigate' ? page(req) : asset(req));
});
`;
}

/** Vite plugin: after the build, writes sw.js listing every file in the output (cache version = hash of their contents). */
export function serviceWorker() {
  return {
    name: 'brush-quest-sw',
    apply: 'build',
    writeBundle: {
      order: 'post',
      async handler(options) {
        const dir = options.dir ?? 'dist';
        const names = (await readdir(dir, { recursive: true, withFileTypes: true }))
          .filter((d) => d.isFile() && d.name !== 'sw.js')
          .map((d) => relative(dir, join(d.parentPath, d.name)).split(sep).join('/'))
          .sort();
        const hash = createHash('sha256');
        for (const name of names) hash.update(name).update(await readFile(join(dir, name)));
        await writeFile(join(dir, 'sw.js'), swSource(['./', ...names], hash.digest('hex').slice(0, 12)));
      },
    },
  };
}
