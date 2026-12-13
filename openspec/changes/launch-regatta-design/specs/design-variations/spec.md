## ADDED Requirements

### Requirement: Remaining previews
The Nacht and Logboek variations SHALL remain available under `/ontwerp/<variant>/` only in the dev server or with `VARIANTS=1`. Regatta SHALL NOT be duplicated there; the switcher's Regatta link SHALL open the same page at its normal URL.

#### Scenario: Switch back to Regatta
- **WHEN** a developer views `/ontwerp/nacht/boot/vloot/` and picks Regatta in the switcher
- **THEN** `/boot/vloot/` opens
