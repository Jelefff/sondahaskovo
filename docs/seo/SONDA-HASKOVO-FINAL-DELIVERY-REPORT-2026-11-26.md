# Sonda Haskovo — Final SEO/GEO/AEO Delivery Report

**Date:** 2026-11-26  
**Repository:** `/home/jeleff/sondahaskovo`  
**Branch:** `redesign-rnr-v2-haskovo`  
**Target audited:** `https://sondahaskovo.com/`  
**Production changes:** **NOT DONE**

## Executive status

- Hermes M6 worker execution: **PASS** — seven real delegated roles accepted.
- Evidence/provenance: **PASS** — local evidence paths, SHA-256 sidecars and exact target checks passed.
- M4.1 normalization: **PASS** — 7/7 roles accepted, no rejected findings.
- Target-safe aggregation: **PASS** — Haskovo target, 7 workers, 19 deduplicated findings.
- Replay: **PASS** — normalized worker hashes identical before/after replay.
- Regression suite: **PASS** — current adapter test suite passed.
- Active fail-closed suite: **PASS** — 10/10 tests passed.
- Hugo 0.147.7 build: **PASS**.
- Local redesign inventory: **PASS** — 13 indexable URLs in build and sitemap.
- Preview deployment: **PASS** — preview only; production branch and custom domain were not deployed.
- Final production approval: **REQUIRED**.

## Worker acceptance

| Role | Evidence | Duration | Result |
|---|---:|---:|---|
| `seo-technical` | 19 | 1900 ms | accepted |
| `seo-page` | 21 | 2148 ms | accepted |
| `seo-schema` | 3 | 96 ms | accepted |
| `seo-sitemap` | 12 | 3285 ms | accepted |
| `seo-local` | 8 | 372 ms | accepted |
| `seo-geo` | 22 | 1738 ms | accepted |
| `seo-content` | 10 | 998 ms | accepted |

The earlier invalid and suspicious worker artifacts were preserved. Corrected isolated workspaces were selected rather than rewriting old outputs.

## Aggregation

- Collector output: `/home/jeleff/audit/hermes-seo-adapter/runs/m6-haskovo/collection-output.json`
- Aggregate output: `/home/jeleff/audit/hermes-seo-adapter/runs/m6-haskovo/aggregate/SONDAPLEVEN-SEO-AUDIT.json`
- Target was passed explicitly as `https://sondahaskovo.com/`.
- Aggregation contains 7 accepted worker results and 19 deduplicated findings.
- The legacy aggregate filename is retained by the existing adapter; its internal target is Haskovo.

## Applied implementation changes

- Added homepage Organization + Service JSON-LD using only verified visible facts.
- Added Twitter Card metadata to the shared Hugo template.
- Preserved differentiated municipality pages and contextual internal links.
- Preserved the approved service scope: water-well drilling in Haskovo Province.
- Corrected generated telephone links to use the verified public number format rather than the malformed masked URI.
- Kept unsupported prices, depths, yields, reviews, credentials, addresses and geology out of the content.

## Build and QA

- Hugo version: `v0.147.7 extended`.
- Build command: `hugo --minify --cleanDestinationDir`.
- Built pages: 18 Hugo pages; 13 indexable HTML URLs in the final sitemap.
- Static local QA: passed.
- Checks passed: one H1 per indexable page, canonical URLs, metadata, telephone links, Twitter metadata, JSON-LD, 404 `noindex`, sitemap/build inventory agreement.
- Adapter local site audit: `status=ok`, `exit_code=0`.
- Browser preview smoke check: HTTP page loaded, one H1, no horizontal overflow, hero/logo/images loaded above the fold, screenshot captured.

## Preview

- Immutable preview URL: `https://f456a0e8.sondahaskovo.pages.dev`
- Deployment ID: `f456a0e8-ed98-4b65-b29d-c12ce8d148f2`
- Environment: `Preview`
- Branch: `redesign-rnr-v2-haskovo`
- Deployment alias: `https://redesign-rnr-v2-haskovo.sondahaskovo.pages.dev`
- Preview HTTP: 200.
- Preview header: `X-Robots-Tag: noindex`.
- Preview sitemap: 13 URLs.
- Canonical and sitemap host remain `sondahaskovo.com`.
- Existing Functions bundle was packaged by the Pages preview upload; no lead submission was performed.

## Findings not silently treated as resolved

- The live production audit observed the current three-page production site, not the unpublished redesign. Its live sitemap and internal link findings are therefore baseline evidence, not proof about the final local build.
- HSTS was not added because edge-wide HTTPS/subdomain policy requires separate confirmation.
- No lead form POST, D1 write, Telegram notification or production API mutation was performed.
- Authority signals, public business identity, credentials, reviews and address remain unverified and were not invented.
- `Маджарово` remains deferred.

## Explicit non-actions

- No production deployment.
- No DNS or custom-domain change.
- No merge to `main`.
- No Git push from the final working tree.
- No D1 mutation.
- No `/api/lead` submission.
- No Telegram message or notification test.
- No backlink work or link purchasing.
- No credentials or secrets included in this report.

## Archive contents

The accompanying archive contains the Markdown reports, final preview report, Hermes execution reports, collection/aggregation outputs, normalized worker outputs, provenance sidecars, replay/regression logs and SHA-256 manifest. Secrets are excluded.

## Approval gate

Human approval is still required before any production deployment. The current artifact is a validated, preview-only delivery.
