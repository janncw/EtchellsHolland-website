# Etchells Holland website

Rebuild of www.etchellsholland.nl as a static site ([Astro](https://astro.build)), spec-first with [OpenSpec](https://github.com/Fission-AI/OpenSpec). It has the same pages and URLs as the WordPress site, in a new design (Regatta), and works on phones. Local only for now: nothing is deployed.

## Run it

Needs Node.js 20 or newer.

```sh
npm install
npm run dev          # http://localhost:4321, reloads on changes
```

Production build and checks:

```sh
npm run build        # static site in dist/
npm run preview      # serve dist/ on http://localhost:4321 (this is the real site)
npm run check-urls   # every old URL and every internal link must resolve
```

## Design

The site uses the **Regatta** design (light top menu, orange Contact button, photo header, cards). Its code lives in `src/variants/`: `VariantLayout.astro` (page frame), `PageView.astro` (page or post), `VHome`, `VBody`, `VListing`, `VPost`, and the CSS in `src/variants/styles/` (`base.css` + `regatta.css`). The live design is set by `LIVE` in `src/variants/lib.ts`.

The Regatta content is the frozen master (snapshot 2026-12-12). Two other designs show the same content as previews for comparison: **Origineel** (the look of the old WordPress site) and **Horizon** (split screen: fixed photo left, content right). With `npm run dev` open http://localhost:4321/ontwerp/ (or `/ontwerp/<origineel|horizon>/<path>/`). They exist only in the dev server or with `VARIANTS=1 npm run build`, never in the normal build. Origineel uses Titillium Web from `public/fonts/`. Specs: `openspec/changes/launch-regatta-design/` and `openspec/changes/refresh-design-variants/`.

## Preview on GitHub Pages

Every push to `main` builds the site with the design previews (`VARIANTS=1`) and publishes it at https://janncw.github.io/EtchellsHolland-website/ (`.github/workflows/pages.yml`). Because that site lives under a sub-path, `scripts/pages-base.mjs` rewrites the root-relative links in the build and adds `noindex`. The real site is built with plain `npm run build`.

## Where things are

- `src/content/pages/` and `src/content/posts/`: all pages and posts. The body is HTML taken from the old site; set `format: markdown` in the front matter to write new content in Markdown.
- Menu groups (De boot, Vereniging) have no page of their own; they link to their first sub-page. Bestuur = profile posts with a `role`.
- `src/content/pages/kalender.md`: the agenda. Its title is also the menu label (Agenda 2027).
- `src/data/menu.json`: menu order. `src/data/slideshow.json` and `src/assets/slideshow/`: background photos.
- `public/wp/wp-content/uploads/`: all media, at the same URLs as before (copied from the old site; in git so a fresh clone builds with its photos).
- `source/` (not in the public repository, because the WordPress export holds member data): the WordPress export, the uploads copy, the theme files and the crawl of the old site. `npm run migrate -- --force` rebuilds all content from it; it overwrites `src/content`, `src/data` and the slideshow photos, so since the content is now edited by hand it refuses to run without `--force`.
- `openspec/changes/`: proposals, designs, tasks and specs (rebuild, design variations, menu restructure, Regatta launch).
- `docs/dead-external-links.md`: links in the content that no longer work.

## Notes for hosting later

- Serve `index.xml` as a directory index so `/feed/` returns the RSS feed (`dist/feed/index.xml`).
- Serve `dist/404.html` for unknown URLs.
