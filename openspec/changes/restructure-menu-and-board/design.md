## Decisions

- **Group labels link to their first sub-page.** A menu entry may have `label` and `children` and no `page`. `getMenu()` gives it the URL of its first child, so every design keeps a working link and keyboard focus still opens the sub-menu on desktop.
- **New slugs with redirects** (`/club/ons-doel/`, `/club/bestuur/`) instead of keeping old slugs under new names, so URLs match the menu. Astro `redirects` cover `/boot/`, `/club/`, `/club/onze-etchells-droom/`, `/club/who-is-who/`, `/category/who-is-who/` and the nine removed profiles.
- **Role as front matter** (`role`) on profile posts, shown in listings and on the profile page. The internal category stays `who-is-who` to keep the change small.
- **Portraits stay small.** The original photos are 100×100 px, so the Regatta board cards show them as 100 px circles rather than enlarging them.
- **Migration guard.** The migration script would overwrite these edits; it now exits unless run with `--force`.
