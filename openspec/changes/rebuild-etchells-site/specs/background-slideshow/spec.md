# Spec Delta

## Purpose

Shows the full-screen crossfading photo slideshow behind the content, as the current Background Manager plugin does.

## ADDED Requirements

### Requirement: Full-screen slideshow
Every page SHALL show a full-screen background photo that covers the window behind the card and crossfades to the next photo of the slideshow set every 4 seconds.

#### Scenario: Crossfade
- **WHEN** a visitor keeps a page open for 10 seconds
- **THEN** the background has changed photo at least twice with a fade

### Requirement: Same photo set
The slideshow SHALL use the same photos as the current site's background gallery, with their credits kept in the content files.

#### Scenario: Photos migrated
- **WHEN** the slideshow set is listed
- **THEN** it contains every photo from the current background gallery

### Requirement: Reduced motion and phones
When the visitor prefers reduced motion the slideshow SHALL show one still photo. On phones the slideshow SHALL load photos sized for the screen and SHALL NOT delay showing the content.

#### Scenario: Reduced motion
- **WHEN** a visitor with reduced motion enabled opens a page
- **THEN** one background photo is shown and it does not change

#### Scenario: Content first
- **WHEN** a visitor on a slow phone connection opens a page
- **THEN** the text is readable before the background photos have loaded
