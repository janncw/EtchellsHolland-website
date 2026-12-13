## Why

Reviewing the Regatta design, the owner found two near-empty overview pages in the menu, an outdated "who is who" list and a homepage with too many blocks. The site gets a simpler structure and a board page instead.

## What Changes

- Remove the overview pages "Etchells - De boot" (`/boot/`) and "Vereniging" (`/club/`). Their text moves to the top of "Design" and of the renamed "Ons doel" page. In the menu both become group labels that open their sub-menu and link to their first sub-page.
- The Design page is laid out as three rows of an equally sized photo with text beside it, alternating left and right: the boat with its key figures (length, waterline, draft, crew, weight, keel), the cockpit console with the design text, and the hull plan with the history of Skip Etchells.
- Rename "Onze droom" to "Ons doel" (`/club/ons-doel/`).
- Replace "Who is who" with "Bestuur" (`/club/bestuur/`): only Gert-Jan Zandt (voorzitter), Ane van der Schaaf (penningmeester) and Mark Leek (secretaris), each with photo and role. The other nine profile pages are removed.
- Homepage: two featured items (Bevrijdingsdag photo; costs and buying a boat, with the owner's text edits) instead of five.
- Contact page: add the general address info@etchellsholland.nl and the secretary.
- Regatta design: the orange header button becomes "Contact" and opens the contact page (no separate Contact menu item, no mail address in the header or footer); news on the homepage is titled "Overig nieuws".
- Every removed or renamed URL redirects to its new place.
- `npm run migrate` no longer runs without `--force`, because content is now edited by hand.

## Capabilities

### Modified Capabilities

- `navigation`: group labels without an overview page; renamed items.
- `member-profiles`: a board page with three members and roles replaces the who-is-who listing.
- `url-preservation`: old URLs of removed or renamed pages redirect.

## Impact

- Content files under `src/content/`, `src/data/menu.json`, `astro.config.mjs` redirects, menu and listing components of the faithful theme and of the variations.
- This deliberately changes content of the faithful rebuild; its look is unchanged.
