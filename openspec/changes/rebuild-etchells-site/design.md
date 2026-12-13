## Context

See proposal.md for the why. The current site is WordPress 4.8.25, installed in `/wp/`, with a custom theme ("Etchells" by Mathijs Enter), the Background Manager plugin for the slideshow, Fancybox 2 for the lightbox, and jQuery. It has no forms, no login for visitors, no search and no comments shown. That makes it a content site that can be fully static.

Source material:
- The crawl archive (`site-analysis/`): rendered HTML of all 100 URLs, the content column of every page and post, the REST exports, the theme CSS/JS and screenshots.
- To come: the WordPress WXR export (Tools → Export) and a copy of `wp-content/uploads`. These hold the hidden slideshow photos, which the REST API does not expose.

Constraint: build and run locally first. Nothing is deployed, and the live WordPress site is never changed.

## Goals / Non-Goals

**Goals:**
- A pixel-close recreation on desktop and a responsive layout on phones.
- Content as plain files in git, so the site can be rebuilt and reviewed without a database.
- No server-side runtime: the build output is plain HTML, CSS, JS and media that any static host can serve.

**Non-Goals:**
- Deployment, hosting, DNS, HTTPS and mail. These are a later change.
- A visual redesign or new content.
- An editing interface for volunteers. This is a later change; see Open Questions.

## Decisions

**1. Static site generator: Astro (MIT).**
Astro builds static HTML from Markdown/HTML content collections. It ships zero JavaScript by default and has typed content schemas.
- Alternatives: Hugo is fast but has a harder templating language for future maintainers. Eleventy is close, but its content typing is weaker. Next.js and other headless setups need a runtime or more build tooling than this site needs. A newer WordPress would keep the maintenance burden the association wants to leave behind.

**2. Content as HTML-bodied Markdown files with front matter.**
Each page and post becomes `src/content/{pages,posts}/<slug>.md`. Front matter holds the WordPress id, title, date, modified date, categories, parent, menu order and excerpt. The body is the cleaned WordPress HTML (Markdown allows inline HTML). That keeps tables and alignment classes intact, without a lossy HTML→Markdown conversion. A migration script generates these files from the WXR export, falling back to the crawl archive, and it can be re-run.

**3. URLs mirror WordPress.**
- Pages keep their hierarchical paths (`/boot/vloot/`).
- Posts stay at `/<slug>/`, with trailing slashes.
- Media is copied to `public/wp/wp-content/uploads/…` at identical paths, so old links and content `src` attributes keep working without rewriting.
- Category archives become redirect pages to the listings.

**4. Theme: port the existing CSS, then add mobile breakpoints.**
- Start from `default.css` and `style.css` and the PNG tiles, unchanged, to get desktop parity.
- Then add a `max-width: 767px` layer for phones: a full-width card, the menu above the content behind a toggle, fluid images and scrollable tables.
- Self-host Titillium Web (OFL) instead of using Google Fonts.

**5. Replace the jQuery plugins with small, dependency-free scripts.**
- Slideshow: two stacked full-screen layers with a CSS opacity transition every 4s, using `srcset` and `prefers-reduced-motion`.
- Menu: CSS `:hover`/`:focus-within` with a height transition on desktop, and a button toggle on phones.
- Lightbox: a small MIT-licensed library (GLightbox) or about 100 lines of our own code. It's fine to choose while implementing, since the specs fix the behaviour.

**6. Local run.**
`npm install`, then `npm run dev` for editing, and `npm run build && npm run preview` for the production build. This needs Node LTS only.

**7. Visual parity check.**
Playwright screenshots of key pages from the new build at 1280px and 360px, compared side by side with the crawl screenshots. They are reviewed by eye, not used as a pixel-diff gate.

**8. Content source: rendered HTML from the crawl, metadata from the export.**
The migration takes each body from the crawled, rendered content column (already wpautop'd, with captions and embeds resolved) and the dates, categories, custom fields (profile photo, summary), menu and slideshow gallery from the WXR export. Bodies are stored as HTML in `.md` files and rendered as-is; new content can use Markdown with `format: markdown`.

## Risks / Trade-offs

- [The RSS feed is built as `/feed/index.xml`] → The future host must serve `index.xml` as the directory index for `/feed/` (one line of config on nginx, Netlify or Cloudflare). `astro preview` does not do this; open `/feed/index.xml` locally.
- [WordPress HTML has inline styles, `[caption]` shortcodes, oEmbed URLs] → The migration script converts captions to `<figure>` and oEmbed URLs to responsive YouTube iframes, and strips Fancybox-specific attributes in favour of a `data-lightbox` marker.
- [Files missing on the old server] → Four referenced files already return 404 on the live site (see source/README.md); their links stay broken until the files are found.
- [Editors currently use WordPress] → Editing becomes "edit a file in git" until an editing interface is added. That is acceptable while the site runs locally only.

## Migration Plan

1. Get the WXR export and the uploads copy (read-only) from the live site.
2. Run the migration script to create the content files and copy the media.
3. Build and review locally.
4. A deployment change follows later. Until then the live WordPress site stays as it is.

Rollback: not applicable. Nothing replaces the live site in this change.

## Open Questions

- Which editing interface, if any, should volunteers use later? Options include Decap/Sveltia CMS (git-based) or editing in GitHub. This doesn't affect these specs.
- Where will it be hosted later, and should the hosting keep `/wp/wp-content/uploads/` paths through redirects or real files? Real files are assumed here.
