# Spec Delta

## Purpose

Lists and shows the who-is-who profiles of members and boats.

## ADDED Requirements

### Requirement: Who is who listing
The Who is who page SHALL list every published profile with its photo, name, boat summary and a "Lees meer…" link, in the current order.

#### Scenario: Listing
- **WHEN** a visitor opens Who is who
- **THEN** 12 profiles are listed

### Requirement: Profile post
Each profile SHALL be shown at /<slug>/ with "Who is who" in the title box, the photo above a box with the name, the profile text and a "< Terug" link.

#### Scenario: Open profile
- **WHEN** a visitor opens a profile
- **THEN** the photo and the profile text show
