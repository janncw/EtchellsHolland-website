# Spec Delta

## Purpose

Keeps the look of the current theme: colours, fonts, background tiles and text styles.

## ADDED Requirements

### Requirement: Colours
The site SHALL use the current theme colours: links #0033a0, link hover #6666cc, menu dividers #acbde0, sub-menu dividers #d8e0f0 and the 2px #d2d2d2 separator between listing items.

#### Scenario: Link colours
- **WHEN** a visitor hovers a text link
- **THEN** the link changes from #0033a0 to #6666cc

### Requirement: Fonts
Headings and the site title SHALL use Titillium Web, served from the site itself, with the same sizes and weights as the current theme. Body text SHALL keep the current font and size proportions.

#### Scenario: Font loads without third parties
- **WHEN** a visitor opens a page with third-party requests blocked
- **THEN** headings still render in Titillium Web

### Requirement: Background tiles
The header, content column and menu column SHALL use the current tiled backgrounds (blue, content and menu tiles) or visually identical CSS.

#### Scenario: Side-by-side comparison
- **WHEN** the home page of the new site and of the current site are screenshotted at 1280px
- **THEN** the header, content and menu backgrounds look the same

### Requirement: Listing item style
Items in the news, results and who-is-who listings SHALL show a heading, a short text and a "Lees meer…" button styled like the current highlight button.

#### Scenario: Listing item
- **WHEN** a visitor views the Nieuws listing
- **THEN** each item has a heading, an excerpt and a "Lees meer…" button, separated by a grey line
