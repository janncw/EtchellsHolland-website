// Checks the built site (dist/) without a server:
//  1. every URL of the current site (docs/old-site-urls.csv, pages and posts; a copy of the crawl's sitemap) has a page
//  2. every internal link, image and file referenced in the built HTML exists
// Run after `npm run build`.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');
const exists = (urlPath) => {
  let p = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (p.endsWith('/')) return fs.existsSync(path.join(DIST, p, 'index.html')) || fs.existsSync(path.join(DIST, p, 'index.xml'));
  return fs.existsSync(path.join(DIST, p));
};

let failures = 0;
const fail = (msg) => { failures++; console.log('MISSING', msg); };

// 1. old URLs
const csv = fs.readFileSync(path.join(ROOT, 'docs/old-site-urls.csv'), 'utf8').trim().split('\n').slice(1);
let old = 0;
for (const line of csv) {
  const [url, type] = line.split(',');
  if (!['page', 'post'].includes(type)) continue;
  old++;
  const p = new URL(url).pathname;
  if (!exists(p)) fail(`old URL ${p}`);
}
for (const p of ['/category/nieuws/', '/category/uitslagen/', '/category/who-is-who/', '/feed/']) if (!exists(p)) fail(`old URL ${p}`);

// 2. references in built HTML
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const html = walk(DIST).filter((f) => f.endsWith('.html'));
const refs = new Map();
for (const f of html) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    if (!refs.has(u)) refs.set(u, path.relative(DIST, f));
  }
}
for (const [u, from] of refs) if (!exists(u)) fail(`${u}  (linked from ${from})`);

console.log(`\nChecked ${old} old page/post URLs and ${refs.size} internal links in ${html.length} HTML files: ${failures} missing.`);
process.exit(failures ? 1 : 0);
