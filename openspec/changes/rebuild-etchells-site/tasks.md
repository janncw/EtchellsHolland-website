## 1. Project setup

- [x] 1.1 Create the Astro project (static output, trailing slashes on), with npm scripts dev, build, preview
- [x] 1.2 Add content collection schemas for pages and posts (title, date, modified, wp_id, categories, parent, menu_order, excerpt, hidden_from_listing)
- [x] 1.3 Add a README with the local run steps

## 2. Content migration

- [x] 2.1 Write a re-runnable migration script: read the WXR export (fallback: crawl archive content/ and raw/ JSON) and write one content file per page and post
- [x] 2.2 Convert [caption] shortcodes to figure, YouTube oEmbed URLs to responsive iframes, Fancybox links to lightbox markers; drop AddThis markup
- [x] 2.3 Replace the inline base64 image on the Design page with an image file
- [x] 2.4 Keep each post's own layout (news, results or profile) from its WordPress template setting
- [x] 2.5 Copy the uploads folder into public/wp/wp-content/uploads/ with identical paths; list any referenced file that is missing
- [x] 2.6 Collect the background slideshow photos and their credits into a slideshow data file

## 3. Theme and layout (desktop parity)

- [x] 3.1 Port default.css and style.css and the PNG tiles; self-host Titillium Web
- [x] 3.2 Build the base layout: header with site title, content column, menu column, footer with the two mailto links
- [x] 3.3 Build the menu from page data in the specified order, with current-page highlighting and open parent sub-menu
- [x] 3.4 Desktop sub-menu reveal on hover and keyboard focus

## 4. Page types

- [x] 4.1 Static page template and the hierarchical page routes
- [x] 4.2 Post template at /<slug>/
- [x] 4.3 Nieuws listing (date dd-mm-yyyy + title, excerpt, Lees meer…), newest first
- [x] 4.4 Wedstrijduitslagen listing
- [x] 4.5 Who is who listing
- [x] 4.6 Agenda page from one editable content file; menu label from the page title

## 5. Interactive parts

- [x] 5.1 Background slideshow: full-screen crossfade every 4s, responsive images, reduced-motion still image
- [x] 5.2 Lightbox with next/previous, Escape, close button and tap-outside
- [x] 5.3 Phone menu toggle with tap-to-open sub-menus

## 6. Responsive layer

- [x] 6.1 Viewport meta; breakpoint at 768px; full-width card and one column on phones
- [x] 6.2 Fluid images and embeds; horizontally scrollable tables

## 7. URLs and extras

- [x] 7.1 Redirect pages for /category/nieuws/, /category/uitslagen/, /category/who-is-who/
- [x] 7.2 RSS feed at /feed/
- [x] 7.3 Dutch 404 page inside the normal frame
- [x] 7.4 URL check script: every URL in sitemap.csv and every upload URL resolves in the local build

## 8. Verification

- [x] 8.1 Playwright screenshots at 1280px and 360px for Home, Vloot, Nieuws, a news post, Uitslagen and a results post, reviewed side by side with the crawl screenshots
- [x] 8.2 Content check: compare page and post text with the crawl archive
- [x] 8.3 Network check: no requests to third-party share, font or tracking services
- [x] 8.4 Write up the dead external links found in the crawl for the content owners
