## Why

The faithful rebuild keeps the 2014 look. The association wants to see what a more modern site could look like before choosing a direction, using the real content rather than mock-ups.

## What Changes

- Add three alternative designs ("variations") that show the same pages, posts, results, who-is-who profiles and slideshow photos as the faithful site:
  - **Regatta**: light and airy, sticky top navigation, full-width photo hero with the slideshow, news as photo cards.
  - **Nacht**: dark, photo-forward, fixed side navigation on desktop over the full-screen slideshow, translucent panels, bold grotesk headings.
  - **Logboek**: editorial magazine style on warm paper, serif headlines, centred masthead, section sub-navigation, magazine-style news and a portrait grid for who-is-who.
- Serve each variation under a preview route `/ontwerp/<variation>/<same path>/`, with an overview at `/ontwerp/` and a small switcher on every variation page to jump between the original and the variations on the same page.
- Preview routes exist only in the development server (`npm run dev`) or when `VARIANTS=1` is set for a build. The normal production build and its URLs stay exactly as they are.
- The faithful theme is not changed.

## Capabilities

### New Capabilities

- `design-variations`: alternative modern designs of the full site, shown side by side with the faithful design for comparison.

### Modified Capabilities

None.

## Impact

- New code under `src/variants/` and `src/pages/ontwerp/`; three self-hosted variable fonts (Inter, Space Grotesk, Fraunces) added as dependencies.
- No change to content, URLs, the faithful layout or the production build output.
- Out of scope: choosing a final design, deployment.
