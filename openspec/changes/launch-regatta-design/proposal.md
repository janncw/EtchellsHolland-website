## Why

The owner reviewed the three design variations and approved Regatta ("Designs are okay, build it"). Regatta becomes the design of the real site; the faithful copy of the old WordPress theme is retired.

## What Changes

- Every page, post and listing is served at its normal URL (`/`, `/boot/ontwerp/`, `/<post>/` …) in the Regatta design: light top navigation with an orange Contact button, a photo header with the page title, card layouts and the Regatta footer.
- The production build contains no design switcher, no `/ontwerp/` pages and no `noindex`; pages get a canonical link and the RSS feed link.
- The old faithful theme (layout, components, `site.css`, Titillium font) is removed.
- Nacht and Logboek stay available as dev-only previews under `/ontwerp/` for reference; Regatta is no longer duplicated there.
- The Bouwers, Vloot, Videos & guides and Te koop pages get structured layouts (builder cards, fleet tiles, link cards, one card per sale listing), agreed with the owner.
- The 404 page uses the Regatta design.

## Capabilities

### Modified Capabilities

- `visual-identity`: the site uses the Regatta design.
- `site-layout`: header, page header and footer follow Regatta; no switcher in production.
- `design-variations`: Regatta is the live design; the remaining variations are dev-only previews.
- `static-pages`: structured layouts for the boat pages.

## Impact

- `src/pages/[...slug].astro`, `src/pages/404.astro`, `src/pages/ontwerp/`, `src/variants/*` (layout, switcher, link prefix), removal of `src/layouts/Base.astro`, `src/components/*`, `src/styles/site.css` and the Titillium dependency.
- Content files of the four boat pages. Still local only: no deployment.
