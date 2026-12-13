## Context

The Regatta design was built as a variation under `/ontwerp/regatta/` using shared components (`VariantLayout`, `VBody`, `VListing`, `VHome`, `VPost`) that take a variant id and prefix internal links with the variation path.

## Decisions

- **Reuse the variation components for the live site.** `prefixFor('regatta')` returns an empty prefix, so the same components render the live pages with normal URLs. One shared `PageView` component renders a page or post for any variant and is used by both the live route and the preview route. Alternative (copying the Regatta markup into a new layout) was rejected: two copies would drift apart.
- **Live vs preview is decided by the variant.** The live variant gets the real document title, canonical link, RSS link and no `noindex`; previews keep `(ontwerp …)` in the title, `noindex` and the switcher.
- **Retire the faithful theme.** Its files are removed rather than kept as a preview, because the owner chose a new design and an unused theme would only need upkeep.

## Risks

- Old URLs must keep working: `npm run check-urls` runs against the production build and must still report 0 missing.
