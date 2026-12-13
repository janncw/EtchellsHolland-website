// Prepare dist/ for a preview on GitHub Pages, where the site lives under a sub-path
// (https://<user>.github.io/<repo>/) instead of the domain root.
// All links in the content are root-relative ("/boot/vloot/", "/wp/..."), so they are
// rewritten to "<base>/..." in every HTML, CSS and XML file. Preview pages also get
// noindex, so search engines keep using the real site.
// Usage: node scripts/pages-base.mjs dist /EtchellsHolland-website
import fs from 'node:fs';
import path from 'node:path';

const [dir = 'dist', baseArg] = process.argv.slice(2);
if (!baseArg) throw new Error('Usage: node scripts/pages-base.mjs <dist> </base>');
const base = '/' + baseArg.replace(/^\/+|\/+$/g, '');

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

// a root-relative path: "/" followed by anything but a second "/" (protocol-relative) or the base itself
const notBase = `(?!/)(?!${base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/)`;
const rules = [
  [new RegExp(`(\\s(?:href|src|action|poster|content)=")/${notBase}`, 'g'), `$1${base}/`],
  [new RegExp(`(\\ssrcset="[^"]*?)(^|,\\s*|")/${notBase}`, 'g'), `$1$2${base}/`],
  [new RegExp(`(url\\(\\s*(?:&quot;|["'])?)/${notBase}`, 'g'), `$1${base}/`],
  [new RegExp(`(&quot;)/${notBase}`, 'g'), `$1${base}/`],
  [new RegExp(`(url=)/${notBase}`, 'g'), `$1${base}/`],
];
// srcset can hold several URLs; repeat that rule until nothing changes
const rewrite = (s) => {
  for (const [re, to] of rules) {
    let prev;
    do { prev = s; s = s.replace(re, to); } while (s !== prev && re.source.includes('srcset'));
  }
  return s;
};

let files = 0;
for (const f of walk(dir)) {
  if (!/\.(html|css|xml)$/.test(f)) continue;
  let s = fs.readFileSync(f, 'utf8');
  const before = s;
  s = rewrite(s);
  if (f.endsWith('.html') && !/name="robots"/.test(s)) s = s.replace('<head>', '<head><meta name="robots" content="noindex">');
  if (s !== before) { fs.writeFileSync(f, s); files++; }
}
// On the preview the start page is the overview of the designs (/ontwerp/). The Regatta
// home page moves to /regatta/, and every link to the home page follows it.
const home = path.join(dir, 'index.html');
const overview = path.join(dir, 'ontwerp', 'index.html');
if (fs.existsSync(overview)) {
  fs.mkdirSync(path.join(dir, 'regatta'), { recursive: true });
  fs.renameSync(home, path.join(dir, 'regatta', 'index.html'));
  for (const f of walk(dir)) {
    if (!f.endsWith('.html')) continue;
    const s = fs.readFileSync(f, 'utf8');
    const t = s.replaceAll(`href="${base}/"`, `href="${base}/regatta/"`);
    if (t !== s) fs.writeFileSync(f, t);
  }
  fs.copyFileSync(overview, home);
  console.log('Start page: overview of the designs; Regatta home at /regatta/.');
}
// 404 page for GitHub Pages
if (fs.existsSync(path.join(dir, '404.html'))) console.log('404.html present');
console.log(`Rewrote root-relative URLs to ${base}/ in ${files} files.`);
