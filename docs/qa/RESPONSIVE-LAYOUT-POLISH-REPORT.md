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

## Human approval gate

The CSS refinement is technically verified but is **not** marked as the permanent approved reusable visual standard until human visual approval.
