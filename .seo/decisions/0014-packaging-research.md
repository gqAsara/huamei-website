# ADR 0014 — Publish the research series separately from daily questions

## Status

Proposed for HPR-001.

## Context

The English factory reports need a stable citation and printable copy.
The daily news publisher already assigns one question to each Shanghai date.

## Decision

Keep drafts outside this public repository. Only add an approved Markdown
report and its public media on release. The archive, static pages and sitemap
read published entries dated on or before the Shanghai build date. Use one
canonical HTML page per slug. Model the report as an Article and its PDF
as an encoding of that article. The archive uses CollectionPage and ItemList.

## Alternatives considered

Reusing the daily queue would displace a question. Treating a factory note
as peer-reviewed research would overstate its evidence.

## Consequences

Publication requires a build. Retain the slug and number when correcting a
report, update the visible revision date, and replace the matching PDF.
All language preferences fall back to English until the locale migration.

## Date / agent / approver

- 2026-12-19
- Site Engineer
- Project owner authorised English publication.
