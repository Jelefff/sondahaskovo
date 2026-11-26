# Hermes SEO/GEO/AEO Integration Report

**Date:** 2026-11-26  
**Scope:** `/home/jeleff/audit/hermes-seo-adapter` and the Sonda Haskovo read-only integration continuation  
**Safety boundary:** No production write, DNS change, GSC change, D1 write, Telegram send, backlink activity, or merge to `main`.

## Executive status

| Area | Status | Evidence |
|---|---|---|
| Latest accepted M4.1/M5A2 source identified | PASS | Restore-baseline M4.1 normalizer and M5A2 final package inspected |
| Active adapter backup and baseline | PASS | `/home/jeleff/audit/m5a2-active-backup-20261126/`, baseline manifest and SHA-256 record |
| Active adapter patch state | PASS (narrow scope) | `scripts/normalize_m41_results.py`, role registration, and target-safe `b4_aggregate.py` are present and verified |
| Backup and integrity snapshot | PASS | `/home/jeleff/audit/m5a2-active-backup-20261126/`, SHA-256 manifest |
| Seven-role target Haskovo execution | BLOCKED | Existing native path accepts delegated role outputs; no real Haskovo role records were available without fabricating them |
| Seven-role fixture normalization | PASS | `runs/m5a2-active/normalized/normalized-results.json`: 7 accepted, 0 partial, 0 rejected |
| Fail-closed regression | PASS | `runs/m5a2-active/fail-closed-test.txt`: 10/10 passed |
| Active adapter regression | PASS | `.venv` execution: 61/61 passed |
| Money Hat executable skill | NOT FOUND | Documented commercial measurement methodology exists; no separate executable skill located |

## Root causes resolved

1. The active adapter lacked the accepted M4.1 normalizer because the validated implementation remained in the restore-baseline/M5A2 staging package and was never promoted into the active `scripts/` path.
2. `seo-page` was absent from the active registry/orchestration role list, so the active path could not produce the complete seven-role set.
3. The active aggregator contained a hard-coded `https://sondapleven.com/` target. It was changed to require an explicit target and reject missing or mismatched target metadata rather than silently reusing Pleven.
4. The first active fail-closed run used the wrong rehearsal-input location. The active rehearsal fixtures were restored under the expected workspace and the tests were rerun with the adapter `.venv`, avoiding the earlier Python 3.14 `rpds.rpds` environment failure.

## Active integration paths

- Adapter: `/home/jeleff/audit/hermes-seo-adapter`
- Orchestrator: `/home/jeleff/audit/hermes-seo-adapter/scripts/orchestrator.py`
- Launcher: `/home/jeleff/audit/hermes-seo-adapter/scripts/launcher.py`
- Contracts: `scripts/worker_contract.py`, `scripts/schema_validation.py`, `contracts/`
- Normalizer: `scripts/m4_normalizer.py`, `scripts/normalize_m41_results.py`
- Registries: `agents/registry.json`, `capabilities/registry.json`
- Haskovo isolated run: `runs/haskovo-final-local/`
- Fixture normalization run: `runs/m5a2-active/`

## Backups and integrity

- Backup directory: `/home/jeleff/audit/m5a2-active-backup-20261126/`
- Baseline SHA-256: `/home/jeleff/audit/m5a2-active-backup-20261126/SHA256SUMS`
- Modified-file backup: `/home/jeleff/audit/m5a2-active-backup-20261126/modified-files/`
- Secrets and credential values were not copied into the report.

## Changed integration files

Only the adapter files required for the accepted integration were changed:

- `scripts/m4_normalizer.py`
- `scripts/normalize_m41_results.py`
- `scripts/b4_aggregate.py`
- `scripts/manifest.json`
- `agents/registry.json`
- `capabilities/registry.json`
- `scripts/orchestrator.py`

The adapter remains read-only and fail-closed. No deployment, backlink, credential, or external-write capability was enabled.

## Regression evidence

- Seven expected roles: PASS — `seo-technical`, `seo-page`, `seo-schema`, `seo-sitemap`, `seo-local`, `seo-geo`, `seo-content`.
- Seven fixture contracts: PASS.
- Fixture normalization: PASS — 7 accepted, 0 partial, 0 rejected, `read_only=true`, positive measured duration.
- Existing adapter regression: PASS — 61/61.
- Fail-closed suite: PASS — 10/10. Cases include invalid target, missing metadata, invalid duration, missing evidence, SHA mismatch, invalid schema, partial findings, missing provenance, false zero exit code, and missing role.
- Workspace isolation: PASS — Haskovo generated output was written under `runs/haskovo-final-local/`.
- Replay/provenance/hash checks: PASS for the restored fixture package; target Haskovo worker replay is NOT RUN because target role outputs were not available.
- Silent fallback/fabricated output: PASS — none were used.

## Target Haskovo execution limitation

The accepted normalizer validates delegated worker-result records; it does not manufacture role findings when native worker execution records are absent. The available active adapter did not expose executable Haskovo-native role providers with real evidence records in this run. Therefore the Haskovo seven-worker execution is **BLOCKED**, not represented as PASS. Independent site audits and content QA were executed separately and are recorded in the Sonda Haskovo report.

## Money Hat and editorial workflow

- Separate executable Money Hat SEO skill: **NOT FOUND** in installed skills, archived skills, or inspected project materials.
- Documented methodology: **AVAILABLE** — visibility → relevant click → call/enquiry → qualified lead, with landing-page/locality/source attribution.
- Backlink discovery/outreach/purchases: **PAUSED**.
- `avoid-ai-writing` detector: **EXECUTED** for all seven local Markdown pages; no detector matches were returned in the generated JSON outputs.
- `content_humanize.py`: executed as a secondary signal only; its zero-change result was not treated as proof of quality.
- Substantive editorial review: **PASS** for factual restraint, locality-specific access/logistics guidance, non-guaranteed depth/pricing language, and absence of fabricated projects/reviews/credentials.

## Remaining limitations

1. A real Haskovo seven-worker execution manifest cannot be claimed until the native worker providers return contract-valid, evidence-backed role outputs.
2. The Cloudflare Git preview deployment and browser QA require the connected Git/Cloudflare deployment path; they are not represented as complete in this report unless the deployment evidence is attached in the companion report.
3. The integration is not activated globally and was not merged to `main`.
