## ADDED Requirements

### Requirement: Regatta design
The site SHALL use the Regatta design: a light page with a top navigation bar, the Etchells logo, an orange "Contact" button, a photo header with the page title, content in cards and a dark blue footer with the menu.

#### Scenario: Any page
- **WHEN** a visitor opens any page of the production site
- **THEN** it is shown in the Regatta design at its normal URL

### Requirement: Header photo per page
Each main page SHALL have its own header photo that fits its subject, configured in `src/data/headers.json`; pages without one use a slideshow photo and news posts use their own first photo.

#### Scenario: Vloot
- **WHEN** a visitor opens `/boot/vloot/`
- **THEN** the header shows a large fleet of Etchells, not a single boat or sail
