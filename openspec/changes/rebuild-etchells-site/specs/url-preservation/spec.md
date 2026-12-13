# Spec Delta

## Purpose

Keeps every existing public URL working so search results and links from other sites stay valid.

## ADDED Requirements

### Requirement: Attachment page links
Links in content that point to a WordPress attachment page SHALL point straight to the file.

#### Scenario: PDF attachment link
- **WHEN** a visitor clicks the link to the Gaastra 1966 article in the Hoofdtorenrace 2023 post
- **THEN** the PDF opens

### Requirement: Pages and posts
Every page and post URL from the current site SHALL return the same content at the same path, with the trailing slash.

#### Scenario: Old link
- **WHEN** a visitor opens /boot/vloot/
- **THEN** the Vloot page shows

### Requirement: Media paths
Every media URL under /wp/wp-content/uploads/ SHALL keep working, including the resized image variants used in content.

#### Scenario: Old image link
- **WHEN** a visitor opens /wp/wp-content/uploads/2014/01/El-Toro.jpg
- **THEN** the image is served

### Requirement: Category archives and feed
The category archives (/category/nieuws/, /category/uitslagen/, /category/who-is-who/) SHALL redirect to the matching listing page, and /feed/ SHALL serve an RSS feed of the latest news posts.

#### Scenario: Category link
- **WHEN** a visitor opens /category/nieuws/
- **THEN** they arrive on the Nieuws listing

#### Scenario: Feed
- **WHEN** a feed reader requests /feed/
- **THEN** it receives valid RSS with the latest posts

### Requirement: Not found page
Unknown URLs SHALL show the Dutch not-found page with the text "De pagina die u zoekt bestaat niet (meer)" (fixing the current typo "zoek") inside the normal page frame, with the right not-found status where the host supports it.

#### Scenario: Unknown URL
- **WHEN** a visitor opens /bestaat-niet/
- **THEN** the not-found page shows with the menu
