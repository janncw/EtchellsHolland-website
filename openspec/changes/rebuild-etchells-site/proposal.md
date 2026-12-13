## Why

The Etchells Holland website runs on WordPress 4.8 (2017) with a custom theme, plugins that are no longer maintained, a dead AddThis share service, a broken HTTPS certificate and no mobile layout. The association wants the same site, with the same look and content, on a modern open-source stack that is easy to keep up to date and works on phones.

## What Changes

- Rebuild the whole public site as a new, self-contained static website that runs locally first. Hosting and DNS stay untouched for now.
- Keep the current visual identity: the blue tiled backgrounds, Titillium Web headings, the 600px "card" with the content column on the left and the menu on the right, the full-screen photo slideshow behind it, and the footer.
- Add a responsive layout for phones and tablets, with the menu collapsing into a toggle on small screens.
- Migrate all content: 18 pages, 75 posts (nieuws, uitslagen, who-is-who), and all media (photos, PDFs, one video, one Word document).
- Keep every existing URL working: pages, posts at `/<slug>/`, category archives and media paths under `/wp/wp-content/uploads/`.
- Drop what no longer works or is not used: AddThis sharing, the open comment setting (no comment form is shown today), the duplicate jQuery load, the inline base64 image on the Design page (replaced by a normal image file).
- Keep both posts where an event has a news report and a separate results post (the crawl analysis wrongly called these duplicates).
- Report dead external links found in the crawl so content owners can fix or remove them. The links themselves are not changed silently.

## Capabilities

### New Capabilities

- `site-layout`: page frame (header with site title, content column, side menu, footer) and how it adapts from desktop to phone.
- `visual-identity`: colours, fonts, background tiles and typography carried over from the current theme.
- `background-slideshow`: full-screen crossfading photo slideshow behind the content.
- `navigation`: main menu with two sub-menus, current-page highlighting, hover reveal on desktop and a toggle menu on phones.
- `static-pages`: the 18 content pages (Home, De boot and its sub-pages, Vereniging and its sub-pages, Agenda, Reglement, Contact) with their text, images and lightbox photos.
- `news`: the Nieuws listing and individual news posts.
- `race-results`: the Wedstrijduitslagen listing and individual results posts, including result tables and attached PDFs.
- `member-profiles`: the Who is who listing and individual member profile posts.
- `agenda`: the yearly race calendar page (Agenda 2026).
- `documents-and-media`: images, PDFs, the video and embedded YouTube videos; the photo lightbox.
- `url-preservation`: every existing public URL keeps resolving, plus a Dutch 404 page and the RSS feed.

### Modified Capabilities

None. This is a new project with no existing specs.

## Impact

- New codebase (static site generator, content files, theme CSS); see design.md.
- Content is migrated from the WordPress export and the crawl archive into version-controlled files.
- No change to the live WordPress site, hosting, DNS or mail during this change.
- Later, separate changes: deployment and hosting, a fixed HTTPS certificate, and possibly an editing interface for club volunteers.
