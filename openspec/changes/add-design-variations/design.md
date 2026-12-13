## Context

The faithful site renders every page through `src/layouts/Base.astro` and `src/pages/[...slug].astro`. Content bodies are HTML from WordPress with absolute internal links (`/boot/`, `/hoofdtorenrace-2024/`) and media under `/wp/wp-content/uploads/`.

## Decisions

- **Preview routes instead of a global theme switch.** `src/pages/ontwerp/[variant]/[...slug].astro` renders the same collection entries through a variation layout. All four designs can be opened next to each other in one `npm run dev` session, and nothing about the faithful routes changes. A runtime theme switch was rejected because the variations need different markup, not only different CSS.
- **Dev-only by default.** `getStaticPaths` returns the variation paths only when `import.meta.env.DEV` or `VARIANTS=1`, so `npm run build` output and `npm run check-urls` are unchanged.
- **Links stay inside the variation.** Internal links in menus, listings and content bodies are prefixed with `/ontwerp/<variation>`; media links (`/wp/...`, `/theme/...`, `/_astro/...`) and external links are left alone.
- **One layout component, three style sheets.** `VariantLayout.astro` emits the header, navigation and footer markup for each variation; each variation's CSS is scoped under `html.v-<id>` so they can share a bundle without clashing.
- **Shared content helpers.** News cards get a picture from the first image in the post body, upgraded to the 768/1024px WordPress size when that file exists. The home page body is split into blocks at the existing `divider` lines so variations can lay them out as cards.
- **Slideshow photos are reused** through a shared helper that builds the same optimised WebP versions as the faithful slideshow.

## Risks

- Body HTML from WordPress contains fixed widths (tables, images). Each variation constrains it with `max-width` and horizontal scrolling for tables.
