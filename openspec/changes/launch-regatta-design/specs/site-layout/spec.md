## ADDED Requirements

### Requirement: Production pages without preview tooling
Production pages SHALL NOT contain the design switcher or a `noindex` instruction, and SHALL NOT include pages under `/ontwerp/`. Each page SHALL have a canonical link and a link to the RSS feed.

#### Scenario: Production build
- **WHEN** the site is built with `npm run build`
- **THEN** no page in the output contains the switcher or `noindex`, and there is no `/ontwerp/` folder

### Requirement: Not-found page
The not-found page SHALL use the site design and link back to the homepage.

#### Scenario: Unknown URL
- **WHEN** a visitor opens a URL that does not exist
- **THEN** a "Pagina niet gevonden" page in the Regatta design is shown
