## Why

The owner fixed the content and structure of the Regatta site as the master ("freeze this content"). They want to compare it again with the original look of the old site, and found Nacht and Logboek too old-fashioned. They asked for two modern, sporty alternatives instead.

## What Changes

- The current Regatta content and structure are frozen as the master: a snapshot (`snapshots/regatta-master-2026-12-12.tgz`) is kept. Content changes are made once, in the shared content files, and every design shows them.
- The original look of the old WordPress site returns as a dev-only preview `Origineel` under `/ontwerp/origineel/`: logo header, blue title box, narrow content column, menu box on the right and the full-screen photo slideshow, filled with the new content and menu.
- Nacht and Logboek are removed.
- A new modern preview `Horizon` is added under `/ontwerp/horizon/`: calm split screen, a large photo stays in view on the left, content scrolls on the right, deep sea teal; every page type is finished for desktop and phone. Earlier candidates (Sprint, Neon, Bento) were rejected by the owner on 2026-12-13; Horizon and Regatta are kept.
- Regatta stays the live design and is not changed.

## Capabilities

### Modified Capabilities

- `design-variations`: the preview set becomes Origineel and Horizon; the Regatta content is the frozen master.

## Impact

- `src/variants/*` (variant list, layout branches, home conditionals, overview, switcher), new `styles/origineel.css`, `styles/horizon.css`; `nacht.css` and `logboek.css` removed.
- Self-hosted Titillium Web font files in `public/fonts/` for the Origineel preview (no npm dependency).
- No content changes, no change to the production build. Still local only: no deployment.
