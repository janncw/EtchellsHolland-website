## Context

All designs render the same content collections through the shared `PageView` and `V*` components. Only the frame (header, navigation, page title, footer) and the CSS differ per design. Styles are scoped under `html.v-<id>`.

## Decisions

- **Freeze by snapshot, not by copy.** Duplicating content per design would let the versions drift. The master is the shared content; the snapshot records the agreed state.
- **Origineel reuses the old frame markup** (logo, title box, `.content` column, menu box, slideshow) but the new content components, so structured pages (Design, Vloot, Te koop, class rules) also work there. The old theme's narrow 340 px column is kept on desktop; listings stack inside it.
- **Titillium Web is self-hosted** from `public/fonts/` with `@font-face`, because the Mac cannot install npm packages.
- **Horizon uses only the font already installed** (Inter).
- **Page-specific styling** (agenda rows) hooks on a `data-page` attribute on `main`, so content files stay design-neutral.
- **Shared behaviour**: all frames use the `v-burger`, `v-subtoggle` and `v-slideshow` hooks, so one script serves every design.

## Risks

- Older browsers without CSS nesting show the previews unstyled; acceptable for dev-only previews (Regatta uses nesting already).
