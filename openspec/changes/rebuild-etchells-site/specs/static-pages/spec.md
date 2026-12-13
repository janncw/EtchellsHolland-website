# Spec Delta

## Purpose

Serves the content pages of the site with the same text, images and structure as today.

## ADDED Requirements

### Requirement: All pages migrated
The site SHALL contain the 18 current pages with the same titles, text, headings, images, links, tables and embedded videos: Home, Etchells – De boot, Design, Class rules, Bouwers, Vloot, Videos & guides, Te koop, Vereniging, Onze droom, Who is who, Historie, Statuten, Agenda 2026, Wedstrijduitslagen, Nieuws, Reglement, Contact.

#### Scenario: Content check
- **WHEN** the text of each page is compared with the crawl archive
- **THEN** the text matches, apart from fixes listed in the change

### Requirement: Page title
Each page SHALL show its title as its main heading and use "Etchells » <title>" as the browser title, with only "Etchells" on Home.

#### Scenario: Browser title
- **WHEN** a visitor opens Contact
- **THEN** the browser tab shows Etchells » Contact

### Requirement: Images in content
Images in page content SHALL keep their size and alignment on desktop and scale down on phones; images that link to a larger version SHALL open in the lightbox.

#### Scenario: Home photo
- **WHEN** a visitor taps the photo on Home
- **THEN** the full-size photo opens in the lightbox

### Requirement: Design page image
The Design page's inline image SHALL be served as a normal image file with the same appearance.

#### Scenario: Design page
- **WHEN** a visitor opens Design
- **THEN** the hull drawing shows and is loaded from an image file
