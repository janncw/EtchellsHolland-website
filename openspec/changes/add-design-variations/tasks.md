## 1. Framework

- [x] 1.1 Add the variation registry, link prefixing and content helpers (`src/variants/lib.ts`)
- [x] 1.2 Add preview routes `/ontwerp/` and `/ontwerp/<variation>/<path>/`, generated in dev or with `VARIANTS=1` only
- [x] 1.3 Add the design switcher shown on every variation page

## 2. Variations

- [x] 2.1 Regatta: top navigation, photo hero with slideshow, news cards, results list, who-is-who cards, footer
- [x] 2.2 Nacht: dark theme, side navigation, full-screen slideshow behind translucent panels
- [x] 2.3 Logboek: editorial theme, masthead, section sub-navigation, magazine news, portrait grid
- [x] 2.4 Phone layouts for all three (menu, tables, images)

## 3. Verification

- [x] 3.1 Production build unchanged: `npm run build` and `npm run check-urls` still pass
- [x] 3.2 `VARIANTS=1` build: every variation page builds and every internal link stays inside its variation
- [x] 3.3 Screenshots of each variation on desktop (1440px) and phone (390px)
