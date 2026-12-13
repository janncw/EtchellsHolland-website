# Spec Delta

## Purpose

Serves all images, documents and videos and provides the photo lightbox.

## ADDED Requirements

### Requirement: All media migrated
Every file from the current uploads folder that is used by a page or post, or listed in the media library, SHALL be served by the new site, including the PDFs, the Word document and the MP4 video.

#### Scenario: PDF link
- **WHEN** a visitor clicks a result PDF link
- **THEN** the PDF opens

### Requirement: Lightbox
Images that link to a larger version SHALL open in a lightbox with next/previous navigation between the linked images on the same page, closable with Escape, a close button or a tap outside the image.

#### Scenario: Gallery
- **WHEN** a visitor opens the first photo of a page with several linked photos
- **THEN** the lightbox shows it and the next arrow shows the next photo

#### Scenario: Close
- **WHEN** the lightbox is open and the visitor presses Escape
- **THEN** the lightbox closes

### Requirement: YouTube embeds
Embedded YouTube videos SHALL play inline and scale to the content width on phones.

#### Scenario: Video on phone
- **WHEN** a visitor opens Videos & guides on a phone
- **THEN** each video fits the screen width

### Requirement: No third-party tracking
Pages SHALL NOT load AddThis or other share or tracking scripts.

#### Scenario: Network check
- **WHEN** a page is loaded with the network log open
- **THEN** no requests go to AddThis or analytics services
