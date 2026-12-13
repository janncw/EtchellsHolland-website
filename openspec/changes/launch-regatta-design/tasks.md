## 1. Live design

- [x] 1.1 Empty link prefix for Regatta; shared `PageView` component for live and preview routes
- [x] 1.2 Live route `[...slug].astro` and `404.astro` render with the Regatta layout
- [x] 1.3 Live pages: real titles, canonical and RSS links, no `noindex`, no switcher
- [x] 1.4 Preview route only for Nacht and Logboek; switcher and overview point Regatta to the live URLs
- [x] 1.5 Remove the faithful theme (layout, components, `site.css`, Titillium font)

## 2. Content

- [x] 2.1 Structured layouts for Bouwers, Vloot, Videos & guides and Te koop
- [x] 2.2 Class rules: Dutch summary of the rule principles, links to the 2026 Class Rules PDF and to Rules and Plans; Design page specs link to Rules and Plans
- [x] 2.3 A fitting header photo per page (`src/data/headers.json`, `src/assets/headers/`); Vloot shows a fleet instead of a single boat

## 3. Verification

- [x] 3.1 `npm run build`: no `/ontwerp/`, no switcher, no `noindex` in `dist/`
- [x] 3.2 `npm run check-urls` reports 0 missing
- [x] 3.3 Screenshots of the production build (desktop and phone); README updated
