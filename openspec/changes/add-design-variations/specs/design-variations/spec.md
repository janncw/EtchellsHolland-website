## ADDED Requirements

### Requirement: Three alternative designs
The site SHALL offer three alternative designs, Regatta, Nacht and Logboek, that each show all pages, posts, listings, who-is-who profiles and slideshow photos of the faithful site with the same text.

#### Scenario: Same content
- **WHEN** a visitor opens `/ontwerp/regatta/hoofdtorenrace-2024/`
- **THEN** the page shows the same title, date and body text as `/hoofdtorenrace-2024/`

### Requirement: Preview routes
Each design SHALL be reachable at `/ontwerp/<design>/` followed by the path of the faithful page, and an overview page at `/ontwerp/` SHALL link to all designs.

#### Scenario: Navigation stays in the design
- **WHEN** a visitor clicks a menu item, listing item or internal link in the body on a Logboek page
- **THEN** the target page opens in the Logboek design

### Requirement: Design switcher
Every design page SHALL show a switcher that opens the same page in the original design or in any other design.

#### Scenario: Compare one page
- **WHEN** a visitor on `/ontwerp/nacht/uitslagen/` chooses "Origineel" in the switcher
- **THEN** `/uitslagen/` opens

### Requirement: Responsive designs
Each design SHALL work from 360px phone width to wide desktop screens without horizontal page scrolling; wide result tables scroll inside their own box.

#### Scenario: Phone menu
- **WHEN** a visitor opens any design at 390px width
- **THEN** the full menu, including sub-pages, is reachable

### Requirement: Faithful site untouched
Adding the designs SHALL NOT change the faithful pages or the production build output.

#### Scenario: Production build
- **WHEN** `npm run build` runs without `VARIANTS=1`
- **THEN** no `/ontwerp/` pages are generated and `npm run check-urls` passes
