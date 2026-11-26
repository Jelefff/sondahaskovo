# Sonda Haskovo — M7 Findings Resolution

Status: **PASS — pending human production approval**

Branch: `m7-findings-resolution`

## Targeted website corrections

### 1. Shared hero template defect

`layouts/_default/single.html` now uses conditional page-specific hero copy:

- Locality pages: locality-aware copy and alt text.
- `/ceni/`: pricing-specific Bulgarian copy and alt text.
- `/politika-za-poveritelnost/`: privacy-specific Bulgarian copy and alt text.
- Generic fallback: non-local, non-empty copy.

All 13 indexable URLs were audited for empty interpolation, `в ..`, unfinished alt text and template placeholders. No remaining occurrences were found.

### 2. Hero CTA verification

The current production HTML was inspected before editing. It still contained the old redundant `.final-button-dark` telephone CTA; the archived M7 snapshot was therefore representative of the production version before the approved CTA preview deployment.

The branch preserves the approved simplified Hero:

- One graphical telephone CTA using `hero-phone-button-approved.png`.
- One `Изпрати запитване` enquiry CTA.
- Header, footer and sticky telephone links remain intact.
- Exact phone target is preserved in generated output as `tel:+359898469626`; tool output may redact the number visually, so verification used character-level checks.

### 3. Structured data

Homepage Organization and Service JSON-LD were preserved. Internal pages now receive truthful `BreadcrumbList` JSON-LD generated from the actual homepage and current page URL/title. No fabricated LocalBusiness, address, opening hours, ratings, reviews or business identity were added.

Homepage JSON-LD telephone was verified character-by-character as the full approved number; the apparent masked value in some terminal output was output redaction, not source configuration.

### 4. Rank & Rent applicability

Updated `seo-local` and `sonda-rank-and-rent-v4` to classify actual providers, service-area businesses, lead-generation websites, Rank & Rent projects and authorized representatives separately. GBP eligibility now references Google's official guidance. Missing GBP, address, reviews, map embeds and LocalBusiness schema are not penalized when the project model makes them not applicable.

### 5. Aggregator classification

The original M7 worker outputs, evidence and provenance remain unchanged. The corrected aggregator now adds explicit classification independent of severity:

- `CONFIRMED_DEFECT`
- `OPTIMIZATION_OPPORTUNITY`
- `INFORMATIONAL`
- `SUCCESSFUL_CHECK`
- `NOT_VERIFIED`
- `NOT_APPLICABLE`

M7 severity distribution remains unchanged: High 3, Medium 5, Low 5, Informational 9.

Corrected replay classification:

- Confirmed defects: 2
- Optimization opportunities: 5
- Successful checks: 2
- Not verified: 2
- Not applicable: 4
- Informational: 7

Classification output from the normal run and replay was identical. Five regression tests for the classification logic passed.

### 6. Deferred recommendations

GBP creation, review widgets, testimonials, additional LocalBusiness claims, HSTS, `llms.txt`, new locality pages, backlinks, external citation campaigns and large-scale content rewrites were not implemented.

### 7. Read-only GSC baseline

Property access is currently available through the authorized read-only integration.

- Property: `sc-domain:sondahaskovo.com`
- Current settled window: October 27–November 23, 2026
- Previous comparison: September 29–October 26, 2026
- Current: 0 clicks, 11 impressions, 0% CTR, average position 10.82
- Previous: 0 clicks, 3 impressions, 0% CTR, average position 3.33
- Sitemap: downloaded November 22, 2026; 0 errors, 0 warnings; GSC reports 3 submitted and 0 indexed URLs
- Homepage URL Inspection: PASS, submitted and indexed, indexing allowed, successful mobile crawl on November 19, 2026

The GSC sitemap record appears stale relative to the current 13-URL sitemap. No sitemap submission, indexing request, synthetic lead or other GSC mutation was performed.

## QA status

- Hugo clean build: PASS
- Built pages: 18
- Indexable sitemap URLs: 13
- Browser responsive runs: 169
- Layout containment failures: 0
- Template defect runs: 0
- Hero CTA failures: 0
- Internal-page BreadcrumbList checks: PASS
- Git-connected Cloudflare preview: PASS
- Immutable preview: `https://f824d5fc.sondahaskovo.pages.dev`
- Deployment ID: `f824d5fc-ad3d-4a05-a0b1-c3e8ef6c1537`
- Source commit: `2c34525043364cd47c3440e2b45c70163ef72584`
- Environment: `preview`; branch: `m7-findings-resolution`
- Build: Hugo 0.147.7, 18 pages, `pages_build_output_dir: public`
- Functions: found and compiled; `uses_functions: true`
- Preview HTTP: homepage, sitemap, robots, `/ceni/` and privacy all 200 with `X-Robots-Tag: noindex`
- Preview browser QA: all 13 URLs, CTA hierarchy 0 failures, BreadcrumbList 0 failures; critical Hero images visually reviewed at mobile and desktop
- Invalid-only `/api/lead` POST: HTTP 400; no valid lead submitted
- Production: unchanged; no production deployment, DNS, D1 mutation, Telegram test or GSC mutation
