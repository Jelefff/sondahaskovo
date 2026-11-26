# SONDA HASKOVO + HERMES M6 — Final Acceptance Report

**Date:** 2026-11-26  
**Repository:** `Jelefff/sondahaskovo`  
**Branch:** `redesign-rnr-v2-haskovo`  
**Production:** unchanged; no merge to `main`

## Final status

- Permanent Hermes seven-worker workflow: **PASS** — reusable procedure documented in `sonda-rank-and-rent-v4`.
- Legacy aggregate filename correction: **PASS** — target-aware and neutral outputs added; legacy filename remains only as an existing-output compatibility alias.
- Haskovo implementation: **PASS** — 13 intended indexable URLs, including 10 local landing pages.
- Git-connected Cloudflare preview: **PASS**.
- Functional acceptance: **PASS** for the requested invalid-only API test.
- Local page visual acceptance: **PASS** for automated checks and reviewed 390/1440 screenshots.
- Final preview SEO verification: **PASS** for the implemented build; remaining limitations are listed below.
- Production release: **NOT DONE** — human approval remains required.

## Git delivery

The final acceptance evidence was generated from code commit `d2446fbc8aa5f5029d0abc21b38e75a1193a0123`. The documentation-only follow-up commit contains this report. The verified immutable Git preview was:

- immutable URL: `https://b6214766.sondahaskovo.pages.dev`
- deployment ID: `b6214766-e151-445f-843c-db784affe147`
- source commit: `0fbb0e86c8030aa108eeb180d72634d5f41a5b53`
- Cloudflare build log: `https://dash.cloudflare.com/7b0fa9b5aa3433d434db831edd22f571/pages/view/sondahaskovo/b6214766-e151-445f-843c-db784affe147`

The final code commit before the report was `d2e688a` (`protect local hero content above overlay`).

No changes were pushed to `main`.

## Cloudflare Git-connected build

Final immutable preview from the final pushed commit is recorded in the delivery message and deployment list. The Cloudflare Pages project is Git-connected to `Jelefff/sondahaskovo`; the trigger type was `github:push`, branch `redesign-rnr-v2-haskovo`, and the source commit matched the pushed branch commit.

Verified build log lines:

- `Executing user command: hugo`
- `hugo v0.147.7 ... +extended`
- `pages_build_output_dir: public`
- `Found Functions directory at /functions. Uploading.`
- `✨ Compiled Worker successfully`
- `Success: Assets published!`
- `Success: Your site was deployed!`

Deployment stages `queued`, `initialize`, `clone_repo`, `build` and `deploy` all returned `success`.

Verified deployment configuration, with values withheld:

- `uses_functions = true`
- D1 binding present: `LEAD_LEDGER`
- secret binding names present: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
- secret values were not read into the report
- production branch remains `main`

## Final URL inventory

The final sitemap contains exactly 13 URLs:

1. `https://sondahaskovo.com/`
2. `https://sondahaskovo.com/ceni/`
3. `https://sondahaskovo.com/politika-za-poveritelnost/`
4. `https://sondahaskovo.com/sondaji-dimitrovgrad/`
5. `https://sondahaskovo.com/sondaji-harmanli/`
6. `https://sondahaskovo.com/sondaji-svilengrad/`
7. `https://sondahaskovo.com/sondaji-lyubimets/`
8. `https://sondahaskovo.com/sondaji-simeonovgrad/`
9. `https://sondahaskovo.com/sondaji-ivaylovgrad/`
10. `https://sondahaskovo.com/sondaji-mineralni-bani/`
11. `https://sondahaskovo.com/sondaji-topolovgrad/`
12. `https://sondahaskovo.com/sondaji-merichleri/`
13. `https://sondahaskovo.com/sondaji-stambolovo/`

All 13 preview routes returned HTTP 200. An unknown acceptance route returned HTTP 404. All canonicals resolve to `https://sondahaskovo.com/...`. The preview returned `X-Robots-Tag: noindex`.

## Functional acceptance

Only the requested invalid request was sent:

```http
POST /api/lead
Content-Type: application/json
{}
```

Result:

```http
HTTP 400
{"ok":false,"error":"Проверете телефона, населеното място и съгласието."}
```

The function validates the required fields before the D1 insert. The read-only D1 check after the request showed:

- total records: `2`
- latest existing record: `2026-09-19T12:38:17.452Z`
- SQL changes: `0`
- rows written: `0`

No valid synthetic lead was submitted. No Telegram notification test was sent.

## Local page visual QA matrix

| Scope | 390 px | 1440 px | Result |
|---|---:|---:|---|
| Homepage | screenshot reviewed | screenshot reviewed | PASS |
| Representative `/sondaji-dimitrovgrad/` | screenshot reviewed | screenshot reviewed | PASS |
| All 10 local pages | automated DOM/link/layout checks | automated DOM/link/layout checks | PASS |

Verified across the 10 local pages:

- approved large telephone CTA present;
- visible telephone number `0898 469 626`;
- phone links resolve to `tel:+359898469626`;
- mobile sticky CTA CSS is fixed-position and bottom-anchored;
- localized H1 present, exactly one per page;
- locality is preselected in the lead form;
- internal links resolve to built routes;
- regional coverage links remain intact;
- no horizontal overflow in the automated build checks;
- no missing image alt text in the local audit;
- hero image and approved CTA asset load in the deployed screenshots;
- desktop local hero overlay was corrected so the localized copy remains readable above the diagonal overlay.

Screenshots:

- `docs/qa/final-acceptance-screenshots/home-390.png`
- `docs/qa/final-acceptance-screenshots/home-1440.png`
- `docs/qa/final-acceptance-screenshots/dimitrovgrad-390.png`
- `docs/qa/final-acceptance-screenshots/dimitrovgrad-1440.png`

## Final preview SEO/GEO/AEO verification

The new preview was verified separately from the earlier three-page production audit.

Read-only checks passed:

- 13-page sitemap inventory;
- HTTP status for every intended route;
- unknown route 404;
- production-host canonicals;
- preview noindex header;
- exact phone-link inventory;
- one H1 per page;
- local-page locality preselection;
- Organization + Service JSON-LD on the homepage;
- Twitter metadata;
- local evidence and internal link resolution;
- local deterministic site audit with zero findings.

The live adapter crawl also verified preview robots and sitemap retrieval. Because the preview intentionally publishes production-host canonical and sitemap URLs, the adapter's same-domain crawl fetches the preview homepage while the complete 13-URL inventory was verified independently against the actual preview host.

## Permanent Hermes skill update

`sonda-rank-and-rent-v4` now makes the validated seven-worker workflow mandatory and documents:

- actual parent Hermes `delegate_task` dispatch;
- the seven role names and registry responsibility;
- installed skill/adapter paths;
- the active adapter and M4.1 normalizer;
- raw evidence, provenance and SHA-256 collection;
- contract and target validation;
- target-safe aggregation and neutral/target-aware output naming;
- replay hash comparison;
- fail-closed rerun handling;
- read-only safety boundaries;
- a reusable arbitrary-authorized-target invocation procedure.

The skill explicitly states that `orchestrator.py` does not independently launch agents. The seven real Haskovo worker results remain preserved under the M6 run workspace.

## Aggregate filename correction

`b4_aggregate.py` now writes:

- `<target-host>-SEO-AUDIT.json` — target-aware primary output;
- `SEO-AUDIT.json` — neutral consumer-safe output;
- `SONDAPLEVEN-SEO-AUDIT.json` only when an existing legacy file is already present in the output directory, as a compatibility alias.

The Haskovo aggregate was rerun and verified with target `https://sondahaskovo.com/`, 7 workers and no provenance sidecars treated as worker findings.

Regression evidence:

- adapter regression: `61 tests ... OK`;
- active fail-closed tests: `10/10`;
- aggregate script compiled and executed successfully.

## Remaining limitations

- No production deployment or custom-domain mutation was performed.
- No valid lead, D1 write or Telegram notification was generated.
- External authority, GBP/NAP, reviews, credentials, address and backlink evidence remain unverified and were not invented.
- HSTS remains a separate edge-policy decision.
- The preview uses production-host canonicals and sitemap URLs while remaining noindex.
- `Маджарово` remains deferred and is not part of the 10 local landing-page set.
- Final production approval is still required.

## Explicit non-actions

No merge to `main`, no DNS change, no GSC change, no D1 schema change, no Telegram credential change, no backlink work and no production publish.
