# Spec Delta

## Purpose

Lists and shows race results, including result tables and attached result PDFs.

## ADDED Requirements

### Requirement: Results listing
The Wedstrijduitslagen page SHALL list every results post, newest first, each with the title as heading, an excerpt and a "Lees meer…" link.

#### Scenario: Listing
- **WHEN** a visitor opens Wedstrijduitslagen
- **THEN** the first item is Enkhuizen Sportboat Cup 2021 and all 27 results posts are listed

### Requirement: Results post
Each results post SHALL be shown at /<slug>/ in the layout chosen for it on the current site ("Uitslag" title box with the title as heading, or the news layout), its result table or linked result PDF readable on desktop and on phones, and a "< Terug" link.

#### Scenario: Table on phone
- **WHEN** a visitor opens a results post with a wide table on a phone
- **THEN** the table scrolls sideways inside its box and the rest of the page does not


### Requirement: Report and result are separate posts
Where an event has both a news report and a results post (for example Enkhuizen Sportboat Cup 2021 and ONK Medemblik 2020), both SHALL be kept, each in its own listing.

#### Scenario: Enkhuizen 2021
- **WHEN** a visitor opens /enkhuizen-sportboat-cup-2021/ and /sport-boat-cup-enkhuizen-2021/
- **THEN** the first shows the news report (listed under Nieuws) and the second the results (listed under Wedstrijduitslagen)
