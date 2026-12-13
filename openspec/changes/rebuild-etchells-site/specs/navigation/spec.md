# Spec Delta

## Purpose

Provides the main menu with its two sub-menus, on desktop and on phones.

## ADDED Requirements

### Requirement: Menu structure
The menu SHALL contain, in this order: Home; Etchells – De boot (Design, Class rules, Bouwers, Vloot, Videos & guides, Te koop); Vereniging (Onze droom, Who is who, Historie, Statuten); Agenda 2026; Wedstrijduitslagen; Nieuws; Contact.

#### Scenario: Menu items
- **WHEN** a visitor views the menu on any page
- **THEN** the items and sub-items appear in that order with those labels

### Requirement: Current page
The menu item of the current page SHALL be highlighted, and the sub-menu that contains it SHALL be open.

#### Scenario: Sub-page open
- **WHEN** a visitor opens Vloot
- **THEN** Vloot is highlighted and the De boot sub-menu is open

### Requirement: Desktop sub-menus
On desktop, a closed sub-menu SHALL slide open when the visitor hovers or keyboard-focuses its parent item and close again when they leave it.

#### Scenario: Hover opens
- **WHEN** a visitor hovers Vereniging on the Home page
- **THEN** its sub-menu slides open

#### Scenario: Keyboard
- **WHEN** a visitor tabs to Vereniging
- **THEN** its sub-menu opens and its links can be reached with the keyboard

### Requirement: Phone menu
On phones the menu SHALL be behind a toggle button; sub-menus SHALL open by tapping, as hover does not exist on touch screens.

#### Scenario: Toggle
- **WHEN** a visitor on a phone taps the menu button
- **THEN** the menu opens and a tap on De boot shows its sub-items

### Requirement: Agenda label
The Agenda menu label SHALL come from the agenda page title, so it changes with the season year.

#### Scenario: New season
- **WHEN** the agenda page title is changed to Agenda 2027
- **THEN** the menu shows Agenda 2027
