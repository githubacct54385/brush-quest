// Fails if the production build breaks the security rules in SPEC.md.
// Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { CSP } from './csp.mjs';

const dist = new URL('../dist/', import.meta.url).pathname;
const problems = [];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const html = readFileSync(join(dist, 'index.html'), 'utf8').replaceAll('&#39;', "'");
if (!html.includes(`content="${CSP}"`)) problems.push('index.html is missing the Content Security Policy meta tag');
if (!/name="referrer" content="no-referrer"/.test(html)) problems.push('index.html is missing the no-referrer policy');

// No inline scripts, inline handlers or inline styles in the HTML.
for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\b[^>]*>/gi)) {
  if (!/\ssrc="/.test(m[1]) || m[2].trim()) problems.push('index.html has an inline <script>');
}
if (/\son[a-z]+\s*=/i.test(html)) problems.push('index.html has an inline event handler');
if (/<style\b/i.test(html) || /\sstyle\s*=/i.test(html)) problems.push('index.html has inline styles');

// Every URL the built files load must be same-origin (no third-party scripts, fonts, analytics).
const external = /(?:src|href)\s*=\s*["'](?:https?:)?\/\/[^"']+/gi;
for (const file of walk(dist).filter((f) => /\.(html|css)$/.test(f))) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(external)) problems.push(`${file.replace(dist, '')}: external URL ${m[0]}`);
  if (/@import\s+url\(\s*["']?https?:/i.test(text)) problems.push(`${file.replace(dist, '')}: external CSS import`);
}
for (const file of walk(dist).filter((f) => f.endsWith('.js'))) {
  const text = readFileSync(file, 'utf8');
  if (/\beval\s*\(|new Function\s*\(/.test(text)) problems.push(`${file.replace(dist, '')}: uses eval or new Function`);
}

if (problems.length) {
  console.error('Security check failed:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('Security check passed.');
