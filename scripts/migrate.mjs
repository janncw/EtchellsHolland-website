// Migrates the current WordPress site into content files for the Astro site.
// Inputs (in source/):
//   etchells-wxr-export.xml   WordPress export (metadata: dates, categories, custom fields, menu, slideshow)
//   crawl/                    rendered content column of every published page and post, and the listing pages
//   uploads/                  copy of /wp/wp-content/uploads/
//   wp-content/               theme and plugin assets
// Outputs:
//   src/content/pages/**.md, src/content/posts/*.md, src/data/menu.json, src/data/slideshow.json,
//   public/wp/wp-content/uploads/**, public/theme/*, src/assets/slideshow/*
// Safe to re-run: generated files are overwritten.
import fs from 'node:fs';
import path from 'node:path';

// Content has been edited by hand since the migration (change restructure-menu-and-board).
// Re-running would overwrite those edits, so it needs an explicit --force.
if (!process.argv.includes('--force')) {
  console.error('migrate: src/content and src/data are now edited by hand. Re-running overwrites them.\nRun `npm run migrate -- --force` only if you really want to start again from the WordPress export.');
  process.exit(1);
}
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'source');
const SITE = /https?:\/\/(?:www\.)?etchellsholland\.nl/g;

const wxr = fs.readFileSync(path.join(SRC, 'etchells-wxr-export.xml'), 'utf8');
const items = wxr.split('<item>').slice(1).map((s) => s.split('</item>')[0]);

const field = (it, tag) => {
  const m = it.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1] : '';
};
const metas = (it) => {
  const out = {};
  for (const m of it.matchAll(/<wp:meta_key><!\[CDATA\[(.*?)\]\]><\/wp:meta_key>\s*<wp:meta_value><!\[CDATA\[([\s\S]*?)\]\]><\/wp:meta_value>/g)) out[m[1]] = m[2];
  return out;
};
const parsed = items.map((it) => ({
  id: Number(field(it, 'wp:post_id')),
  type: field(it, 'wp:post_type'),
  status: field(it, 'wp:status'),
  slug: decodeURIComponent(field(it, 'wp:post_name')),
  title: field(it, 'title'),
  date: field(it, 'wp:post_date'),
  modified: field(it, 'wp:post_modified'),
  parent: Number(field(it, 'wp:post_parent')),
  menuOrder: Number(field(it, 'wp:menu_order')),
  url: field(it, 'wp:attachment_url'),
  link: field(it, 'link'),
  excerptRaw: field(it, 'excerpt:encoded'),
  categories: [...it.matchAll(/<category domain="category" nicename="([^"]+)"/g)].map((m) => m[1]),
  meta: metas(it),
}));
const byId = new Map(parsed.map((p) => [p.id, p]));

const decode = (s) =>
  s.replace(/&#8211;/g, '–').replace(/&#8230;/g, '…').replace(/&amp;/g, '&').replace(/&#8217;/g, '’')
    .replace(/&#8216;/g, '‘').replace(/&#8220;/g, '“').replace(/&#8221;/g, '”').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'");
const relUrl = (u) => (u || '').replace(SITE, '') || '/';

// ---------- helpers ----------
const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const mkdir = (p) => fs.mkdirSync(p, { recursive: true });
const yaml = (obj) =>
  Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join('\n');
const writeEntry = (file, front, body) => {
  mkdir(path.dirname(file));
  fs.writeFileSync(file, `---\n${yaml(front)}\n---\n${body.trim()}\n`);
};
const readCrawl = (rel) => {
  const f = path.join(SRC, 'crawl', rel);
  if (!fs.existsSync(f)) return null;
  const s = fs.readFileSync(f, 'utf8');
  return s.replace(/^<!--[\s\S]*?-->\s*/, '');
};

// WordPress attachment pages (e.g. /boot/ontwerp/artikel-gaastra-1966/) link straight to the file instead
const attachmentPages = new Map(
  parsed.filter((p) => p.type === 'attachment' && p.link).map((p) => [relUrl(p.link), relUrl(p.url)]),
);

// Cleans the rendered WordPress content column.
const clean = (html) => {
  let h = html;
  h = h.replace(/<div class="addthis_native_toolbox"><\/div>/g, '');
  h = h.replace(/<p><a>&lt; Terug<\/a><\/p>/g, '');
  h = h.replace(/\s*<\/div>\s*$/, ''); // closing .content div from the crawl cut
  h = h.replace(SITE, ''); // root-relative links and images
  h = h.replace(/ rel="fancybox-thumb"/g, '');
  h = h.replace(/href="(\/[^"]*\/)"/g, (m, u) => (attachmentPages.has(u) ? `href="${attachmentPages.get(u)}"` : m));
  h = h.replace(/\[\/?caption[^\]]*\]/g, '');
  h = h.replace(/^\t+/gm, '');
  h = h.replace(/_{10,}/g, (m) => `<span class="divider">${m}</span>`); // underscore divider lines
  return h.trim();
};

// ---------- pages ----------
const PAGES_OUT = path.join(ROOT, 'src/content/pages');
rm(PAGES_OUT);
const pages = parsed.filter((p) => p.type === 'page' && p.status === 'publish');
const pagePath = (p) => {
  const parts = [];
  let cur = p;
  while (cur) {
    parts.unshift(cur.slug);
    cur = cur.parent ? byId.get(cur.parent) : null;
  }
  return parts.join('/');
};
const templateOf = { nieuws: 'nieuws', uitslagen: 'uitslagen', 'club/who-is-who': 'who-is-who' };
let designImage = null;
for (const p of pages) {
  const ppath = p.slug === 'home' ? '' : pagePath(p);
  const crawlName = (ppath || 'home').replace(/\//g, '__') + '.html';
  let body = readCrawl(`pages/${crawlName}`);
  if (body === null) throw new Error(`No crawl content for page ${ppath}`);
  body = clean(body);
  if (templateOf[ppath]) body = ''; // listing pages: the list is generated
  // Design page: move the inline base64 image to a file
  body = body.replace(/src="data:image\/(png|jpe?g|gif);base64,([^"]+)"/, (m, ext, data) => {
    designImage = `/theme/ontwerp-afbeelding.${ext === 'jpeg' ? 'jpg' : ext}`;
    mkdir(path.join(ROOT, 'public/theme'));
    fs.writeFileSync(path.join(ROOT, 'public', designImage), Buffer.from(data, 'base64'));
    return `src="${designImage}"`;
  });
  writeEntry(path.join(PAGES_OUT, `${ppath || 'index'}.md`), {
    title: decode(p.title),
    wp_id: p.id,
    date: p.date,
    modified: p.modified,
    menu_order: p.menuOrder,
    template: templateOf[ppath],
  }, body);
}

// ---------- listing excerpts and order from the crawl ----------
const listing = (file) => {
  const h = readCrawl(`listings/${file}`) || '';
  const out = [];
  for (const m of h.matchAll(/<div class="(?:nieuws|who-is-who clear)">([\s\S]*?)Lees meer…<\/a><\/p>\s*<\/div>/g)) {
    const block = m[1] + "</a></p>";
    const slug = block.match(/href="https?:\/\/[^"]+\/([^/"]+)\/" title="Lees meer"/)?.[1];
    const ps = [...block.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((x) => x[1]);
    let excerpt = (ps[0] || '').replace(/<br>\s*<a [\s\S]*$/, '').replace(/<[^>]+>/g, '').trim();
    out.push({ slug: decodeURIComponent(slug), excerpt: decode(excerpt.replace(/&nbsp;/g, ' ')) });
  }
  return out;
};
const lists = {
  nieuws: listing('nieuws.html'),
  uitslagen: listing('uitslagen.html'),
  'who-is-who': listing('club__who-is-who.html'),
};

// ---------- posts ----------
const POSTS_OUT = path.join(ROOT, 'src/content/posts');
rm(POSTS_OUT);
const posts = parsed.filter((p) => p.type === 'post' && p.status === 'publish');
let count = 0;
for (const p of posts) {
  const cat = p.categories.includes('who-is-who') ? 'who-is-who' : p.categories.includes('uitslagen') ? 'uitslagen' : 'nieuws';
  let body = readCrawl(`posts/${cat}/${p.slug}.html`);
  if (body === null) throw new Error(`No crawl content for post ${p.slug}`);
  let image;
  if (cat === 'who-is-who') {
    // keep only the profile text inside .who-is-who-2, after the name heading
    const m = body.match(/<div class="who-is-who-2">\s*<h2 class="blue">[\s\S]*?<\/h2>([\s\S]*?)<p><a>&lt; Terug<\/a><\/p>/);
    body = m ? m[1] : body;
    const att = byId.get(Number(p.meta.afbeelding));
    image = att ? relUrl(att.url) : undefined;
  } else {
    body = body.replace(/^<h2 class="blue">[\s\S]*?<\/h2>\s*(<div class="addthis_native_toolbox"><\/div>)?\s*(<br>)?/, '');
  }
  body = clean(body);
  const li = lists[cat].findIndex((x) => x.slug === p.slug);
  writeEntry(path.join(POSTS_OUT, `${p.slug}.md`), {
    title: decode(p.title),
    wp_id: p.id,
    date: p.date,
    modified: p.modified,
    category: cat,
    // page layout as chosen per post in WordPress ("custom_post_template"); default is the news layout
    layout: { 'single-uitslagen.php': 'uitslag', 'single-who-is-who.php': 'who-is-who' }[p.meta.custom_post_template] ?? 'nieuws',
    excerpt: li >= 0 ? lists[cat][li].excerpt : undefined,
    summary: p.meta.korte_samenvatting ? decode(p.meta.korte_samenvatting) : undefined,
    image,
    list_order: li >= 0 ? li : undefined,
  }, body);
  count++;
}

// ---------- menu ----------
const navItems = parsed
  .filter((p) => p.type === 'nav_menu_item' && p.status === 'publish')
  .map((p) => ({ id: p.id, order: p.menuOrder, parent: Number(p.meta._menu_item_menu_item_parent), page: byId.get(Number(p.meta._menu_item_object_id)) }))
  .sort((a, b) => a.order - b.order);
const toEntry = (n) => ({ page: n.page.slug === 'home' ? 'index' : pagePath(n.page) });
const menu = navItems
  .filter((n) => !n.parent)
  .map((n) => {
    const children = navItems.filter((c) => c.parent === n.id).map(toEntry);
    return children.length ? { ...toEntry(n), children } : toEntry(n);
  });
mkdir(path.join(ROOT, 'src/data'));
fs.writeFileSync(path.join(ROOT, 'src/data/menu.json'), JSON.stringify(menu, null, 2) + '\n');

// ---------- slideshow ----------
const gallery = parsed.find((p) => p.type === 'myatu_bgm_gallery');
const slides = parsed
  .filter((p) => p.type === 'attachment' && p.parent === gallery.id)
  .sort((a, b) => a.menuOrder - b.menuOrder || a.id - b.id);
const SLIDE_DIR = path.join(ROOT, 'src/assets/slideshow');
rm(SLIDE_DIR);
mkdir(SLIDE_DIR);
const slideshow = slides.map((s) => {
  const rel = relUrl(s.url).replace('/wp/wp-content/uploads/', '');
  const file = rel.replace(/\//g, '-');
  fs.copyFileSync(path.join(SRC, 'uploads', rel), path.join(SLIDE_DIR, file));
  const caption = decode(field(items[parsed.indexOf(s)], 'excerpt:encoded')).trim();
  return { file, caption };
});
fs.writeFileSync(path.join(ROOT, 'src/data/slideshow.json'), JSON.stringify({ interval_seconds: 4, gallery: decode(gallery.title), slides: slideshow }, null, 2) + '\n');

// ---------- media and theme files ----------
const UP_OUT = path.join(ROOT, 'public/wp/wp-content/uploads');
rm(UP_OUT);
mkdir(path.dirname(UP_OUT));
fs.cpSync(path.join(SRC, 'uploads'), UP_OUT, { recursive: true, dereference: true });
const THEME_IMG = path.join(SRC, 'wp-content/themes/etchells/images');
mkdir(path.join(ROOT, 'public/theme'));
for (const f of ['bg-blue.png', 'bg-content.png', 'bg-menu.png', 'menu-indicator.png', 'logo-etchells.png']) {
  fs.copyFileSync(path.join(THEME_IMG, f), path.join(ROOT, 'public/theme', f));
}

console.log(`pages: ${pages.length}, posts: ${count}, menu items: ${navItems.length}, slideshow: ${slideshow.length}, design image: ${designImage}`);
