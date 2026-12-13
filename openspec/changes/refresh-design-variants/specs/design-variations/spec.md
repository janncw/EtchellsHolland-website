## ADDED Requirements

### Requirement: Frozen master content
The content and structure of the Regatta site SHALL be the master for every design. Designs SHALL differ only in frame and styling, never in text, menu or page structure.

#### Scenario: Content change shows in every design
- **WHEN** the text of `/club/ons-doel/` is changed in its content file
- **THEN** `/club/ons-doel/` and `/ontwerp/<variant>/club/ons-doel/` show the new text

### Requirement: Origineel preview
The original look of the old site SHALL be available as preview `Origineel` under `/ontwerp/origineel/`, with the logo header, blue title box, content column, menu box with "Info aanvragen", full-screen photo slideshow and blue footer, filled with the master content and menu.

#### Scenario: Old look with new menu
- **WHEN** a developer opens `/ontwerp/origineel/club/bestuur/`
- **THEN** the page shows the old frame, the menu contains "Ons doel" and "Bestuur", and the three board members are listed

### Requirement: Horizon preview
A modern preview `Horizon` SHALL be available: a split screen with a photo that stays in view on the left and the content on the right. It SHALL work on phones with a menu button.

#### Scenario: Phone menu
- **WHEN** a visitor opens `/ontwerp/horizon/` on a 390 px wide screen and taps the menu button
- **THEN** the full menu opens

## REMOVED Requirements

### Requirement: Remaining previews
**Reason**: Nacht and Logboek were found too old-fashioned and are replaced by Origineel and Horizon.
**Migration**: Use the previews under `/ontwerp/`; the switcher's Regatta link still opens the normal URL.
