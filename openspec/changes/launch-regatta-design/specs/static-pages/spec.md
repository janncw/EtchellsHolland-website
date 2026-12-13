## ADDED Requirements

### Requirement: Structured boat pages
The boat pages SHALL present their content in a structured layout: Bouwers as cards per current builder plus tiles for former builders; Vloot with key figures, the largest European fleets, the Dutch boats and other fleets per region; Videos & guides as link cards in groups; Te koop as one card per listing with photos, price and contact.

#### Scenario: Te koop
- **WHEN** a visitor opens `/boot/te-koop/`
- **THEN** each listing is shown as its own card with its photos, asking price and contact details

### Requirement: Current class rules
The Class rules page SHALL summarise the rule principles in Dutch (keeping the English golden rule) and SHALL link to the International Etchells Class Rules effective 1 January 2026 and to the class's Rules and Plans page, instead of the 2013 rules.

#### Scenario: Download rules
- **WHEN** a visitor clicks "Download de regels (PDF)" on `/boot/class-rules/`
- **THEN** the 2026 Class Rules PDF on etchells.org opens
