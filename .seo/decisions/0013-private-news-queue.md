# ADR 0013 — Keep future daily questions in a private Sanity queue

## Status

Accepted for the 11:00 Shanghai publishing schedule.

## Context

The site repository is public. Checking in a month of unpublished editions
would make every answer visible in the Git history before publication.

## Decision

Store each future edition under a [restricted Sanity document ID](https://www.sanity.io/docs/content-lake/ids)
of the form `packagingNewsQueue.YYYY-MM-DD`. The server checks the current
Shanghai date and hour, existing published edition and any checked-in
edition first. It then considers the local daily draft, the private entry
and finally the established fallback. A valid edition must pass the same
question, photograph, duplicate and Wednesday research checks.

The cron creates the public document once under `packagingNews-YYYY-MM-DD`.
The archive, feed and article pages read only published editions. Supplied
photographs remain public assets with content-based filenames.

## Alternatives considered

Time-gating only the website would still expose future answers in the
source repository. An additional scheduler would duplicate the existing
Vercel job and require its own monitoring.

## Consequences

Run `scripts/queue-packaging-news.py` with the start date and number of days
for local validation. The authenticated `--write` mode creates missing
entries and verifies them by reading them back. Use `--verify` for a
read-only check. Existing records with different content need review.

## Date / agent / approver

- 2026-12-16
- Site Engineer
- Project owner authorised daily publication.
