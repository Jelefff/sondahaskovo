# Sonda Haskovo Responsive Layout Polish

Status: **PASS — pending human visual approval**

## Scope

- CSS-only responsive refinement; SEO/GEO/AEO content, URLs, metadata, schema, sitemap, images, lead API, D1 and Telegram integration were not changed.
- Protected approved telephone asset and link preserved: `static/images/haskovo/hero-phone-button-approved.png`, `tel:+359898469626`.
- Removed the shared `main{overflow:hidden}` concealment rule and replaced it with `min-width:0`; actual containment was then checked with element rectangles.

## Root causes addressed

- Shared page wrappers did not impose a consistent max-width and responsive horizontal inset.
- Hero grid/flex children lacked explicit shrink constraints, allowing long locality content to pressure layout bounds.
- Hero heading and action sizing used broad inherited rules without a final long-name clamp/wrapping guard.
- Hero decorative layering was not uniformly protected for every hero-copy child.
- The former global overflow rule could hide, rather than expose, horizontal defects.

## Modified files

- `static/css/site.css`
- `static/css/rnr-v2.css`
- `docs/qa/RESPONSIVE-LAYOUT-POLISH-REPORT.md`
- `docs/qa/responsive-polish-matrix.json`
- `docs/qa/responsive-polish/*.png`

## Browser QA matrix

- Pages tested: **13**
- Viewports per page: **13** (`320, 360, 375, 390, 412, 430, 468, 768, 1024, 1280, 1440, 1920, 2560`)
- Rendered browser runs: **169**
- Document/body horizontal overflow failures: **0**
- Individual element bounding-rectangle containment failures: **0**
- Combined layout failures: **0**

All 13 intended sitemap URLs were preserved in the local Hugo build; the sitemap count remains 13.

## Visual evidence

- Stambolovo before/after: mobile 390px and desktop 1440px.
- Representative final screenshots: homepage, Dimitrovgrad, Mineralni Bani and Topolovgrad at 390px and 1440px.

## Git-connected preview verification

- Feature commit: `011a6b89f9e9631d83cd6a27720ef38b9bd8de5c`
- Immutable preview: `https://67765220.sondahaskovo.pages.dev`
- Cloudflare deployment ID: `67765220-e8ff-4c33-8f9b-d70a9e5ca832`
- Source commit match: PASS
- Cloudflare stages `queued`, `initialize`, `clone_repo`, `build`, `deploy`: PASS
- Hugo `0.147.7`, output `public`, Functions directory, Worker compilation: PASS
- `uses_functions = true`: PASS
- Preview `X-Robots-Tag: noindex`: PASS
- Preview browser checks: 26 rendered runs across all 13 pages at 390px and 1440px; zero containment/scroll failures; canonical and telephone-link checks passed.

## Human approval gate

The CSS refinement is technically verified but is **not** marked as the permanent approved reusable visual standard until human visual approval.
