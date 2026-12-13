# Spec Delta

## Purpose

Shows the race calendar for the current season.

## ADDED Requirements

### Requirement: Agenda page
The agenda page at /kalender/ SHALL show the season's races with date, event name and place, in date order, as today.

#### Scenario: 2026 calendar
- **WHEN** a visitor opens /kalender/
- **THEN** the first entry is 3 mei 2026, Wedstrijd 1, Etchells Holland, Hoorn

### Requirement: Easy yearly update
Changing the season's races SHALL only require editing one content file.

#### Scenario: New season
- **WHEN** an editor replaces the 2026 races with 2027 races in that file and rebuilds
- **THEN** the agenda page and the menu label show the 2027 season
