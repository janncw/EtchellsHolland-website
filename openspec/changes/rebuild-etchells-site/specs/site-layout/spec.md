# Spec Delta

## Purpose

Defines the page frame shared by every page, matching the current site on desktop and adapting it to phones and tablets.

## ADDED Requirements

### Requirement: Desktop page frame
On viewports 768px wide and up, every page SHALL show the Etchells logo top left, a centred 600px card with the blue title box, the content column on the left and the menu column on the right, and a footer bar at the bottom, with the slideshow visible around the card.

#### Scenario: Desktop view matches current layout
- **WHEN** a visitor opens any page in a 1280px-wide browser
- **THEN** the card is 600px wide and centred, the content column is on the left and the menu on the right, as on the current site

### Requirement: Phone layout
On viewports narrower than 768px, the card SHALL take the full width, the content SHALL be one column, and the menu SHALL move above the content behind a menu toggle. No horizontal scrolling SHALL be needed.

#### Scenario: Page on a 360px phone
- **WHEN** a visitor opens any page on a 360px-wide screen
- **THEN** the content fills the width in one column, text is readable without zooming and the page does not scroll sideways

#### Scenario: Wide content on a phone
- **WHEN** a page contains a result table or image wider than the screen
- **THEN** the table scrolls horizontally inside its own box and images scale down to the screen width

### Requirement: Viewport and zoom
Every page SHALL declare a responsive viewport and SHALL NOT block the visitor from zooming.

#### Scenario: Pinch zoom
- **WHEN** a visitor pinches to zoom on a phone
- **THEN** the page zooms

### Requirement: Contact links
Every page SHALL show the blue "Info aanvragen" link under the menu and a footer bar with the info@etchellsholland.nl e-mail link, as on the current site.

#### Scenario: Contact links
- **WHEN** a visitor clicks "Info aanvragen" or the footer e-mail link on any page
- **THEN** a new e-mail to info@etchellsholland.nl opens
