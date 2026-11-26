# M6 — Hermes Native SEO/GEO/AEO Worker Execution Report

**Status:** IN PROGRESS — native worker batch has not yet fully returned  
**Date:** 2026-11-26  
**Target:** `https://sondahaskovo.com/`  
**Adapter:** `/home/jeleff/audit/hermes-seo-adapter/`

## Executive status

| Gate | Status | Evidence |
|---|---|---|
| Accepted M4.1/M5A2 baseline preserved | PASS | Existing adapter, normalizer, contracts and registries retained |
| Pre-change backup | PASS | `/home/jeleff/audit/m6-prechange-backup-20261126/hermes-seo-adapter.tar.gz` |
| Backup SHA-256 | PASS | `313a9dcf37d052377d9199b7782fc47852d5ac1f74a230090926564a4e4c2791` |
| Launcher doctor | PASS | `scripts/launcher.py doctor` |
| Root cause identified | PASS | Adapter has no native dispatch/provider; it only reads worker JSON files |
| Seven native workers dispatched | IN PROGRESS | Hermes delegation batch `deleg_5a192263` |
| Contract validation | NOT RUN | Waiting for all worker artifacts |
| M4.1 normalization | NOT RUN | Waiting for all worker artifacts |
| Target-specific aggregation | NOT RUN | Waiting for all worker artifacts |
| Replay | NOT RUN | Waiting for accepted normalized outputs |
| Preview deployment | NOT RUN | Blocked until M6 acceptance and final QA |

## Exact root cause

The existing `scripts/orchestrator.py` is a planner/collector, not a native worker provider. It:

1. builds a role plan;
2. runs deterministic allowlisted tools through `scripts/launcher.py`;
3. reads already-created `*.json` files from `--workers-dir`;
4. inserts synthetic fallback status entries when worker files are missing.

It never invokes Hermes delegation, an installed role provider, or a worker prompt template. The existing M4.1 normalizer validates and normalizes supplied worker results; it does not execute workers.

The exact execution layer is therefore the Hermes orchestration-side delegation step. The adapter role files under `agents/` are prompt templates, not independently installed Hermes skill names.

## Native execution method

Seven bounded read-only Hermes worker tasks were dispatched with isolated workspaces:

- `seo-technical`
- `seo-page`
- `seo-schema`
- `seo-sitemap`
- `seo-local`
- `seo-geo`
- `seo-content`

Each worker was instructed to:

- use the existing adapter/native tools;
- load the relevant installed skill guidance;
- perform real evidence collection;
- preserve raw evidence;
- write `worker-result.json`;
- write `provenance.json` with skill/tool paths and SHA-256 hashes;
- return positive measured duration and exact target metadata;
- fail rather than fabricate findings.

The parent process will accept only files that pass the existing `worker_contract.py`, schema, target, evidence, provenance and hash checks.

## Installed skills and role mapping

The seven adapter role names are not installed Hermes skill names. They are adapter roles backed by existing skills/tools:

- `seo-technical` → `seo-audit`, `hugo-site-engineering`, technical parsing tools
- `seo-page` → `site-architecture`, `content-strategy`, page/parser tools
- `seo-schema` → `schema`, JSON-LD parsing/validation tools
- `seo-sitemap` → `seo-audit`, sitemap/robots/fetch tools
- `seo-local` → `ai-seo`, local-service SEO materials, repository and official-source evidence
- `seo-geo` → `ai-seo`, semantic/entity/schema evidence
- `seo-content` → `content-strategy`, `avoid-ai-writing`, content-quality tools

No separate executable Money Hat skill was found. The documented methodology remains: visibility → relevant click → call/enquiry → qualified lead.

## Existing baseline

- Adapter regression: 61/61 PASS.
- Fail-closed tests: 10/10 PASS.
- Fixture normalization: previously 7/7 accepted in isolated staging.
- Adapter mode: read-only and manual-approval gated.
- No production writes, DNS changes, GSC configuration changes, D1 schema changes, Telegram sends, backlink activity, or merge to `main`.

## Required acceptance sequence

After all seven worker artifacts return:

1. verify exactly seven role IDs and exact target;
2. verify positive duration and provider metadata;
3. verify contract/schema validity;
4. verify raw worker/evidence/provenance SHA-256 hashes;
5. verify workspace isolation and no cross-target paths;
6. run `normalize_m41_results.py`;
7. run target-safe `b4_aggregate.py`;
8. replay from stored raw worker outputs;
9. rerun 61/61 regression and 10/10 fail-closed tests;
10. record real worker count separately from planned count;
11. only then update the Haskovo implementation report and proceed to commit/preview.

## Current limitations

- The seven worker execution batch is still running; no PASS claim is made yet.
- No target-specific normalized output or aggregation is claimed yet.
- No Cloudflare preview deployment is claimed.
- Existing Haskovo content changes remain uncommitted on `redesign-rnr-v2-haskovo`.

## Artifact locations

- Pre-change backup: `/home/jeleff/audit/m6-prechange-backup-20261126/`
- Existing integration report: `docs/seo/HERMES-SEO-GEO-AEO-INTEGRATION-REPORT-2026-11-26-FINAL.md`
- Existing Haskovo execution report: `docs/seo/SONDA-HASKOVO-SEO-GEO-AEO-EXECUTION-REPORT-2026-11-26.md`
- Expected M6 worker root: `/home/jeleff/audit/hermes-seo-adapter/runs/m6-haskovo/workers/`
- Delegation batch: `deleg_5a192263`
