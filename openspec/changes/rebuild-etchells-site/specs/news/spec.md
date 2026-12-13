# Spec Delta

## Purpose

Lists and shows the association's news posts.

## ADDED Requirements

### Requirement: News listing
The Nieuws page SHALL list every news post, newest first, each with the date (dd-mm-yyyy) and title as heading, an excerpt and a "Lees meer…" link to the post.

#### Scenario: Order and date
- **WHEN** a visitor opens Nieuws
- **THEN** the first item is "08-05-2024 Hoofdtorenrace 2024" and items follow in date order, newest first

### Requirement: News post
Each news post SHALL be shown at /<slug>/ with "Nieuws" in the title box, the date and title as heading, the full text, images, embedded videos and attached files, and a "< Terug" link.

#### Scenario: Open a post
- **WHEN** a visitor clicks Lees meer… on Hoofdtorenrace 2024
- **THEN** the full report opens at /hoofdtorenrace-2024/


### Requirement: No comments
Posts SHALL NOT show or accept comments.

#### Scenario: No comment form
- **WHEN** a visitor opens any post
- **THEN** there is no comment form or comment count
