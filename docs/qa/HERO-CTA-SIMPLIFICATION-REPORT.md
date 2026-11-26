# Sonda Haskovo — Final Hero CTA Simplification

Status: **PASS — pending final production approval**

## Scope

Removed the redundant standard black telephone button from the Hero templates. The approved graphical telephone CTA remains the primary phone action, and the Hero now contains exactly one secondary enquiry button.

Protected site content, SEO/GEO/AEO implementation, URLs, metadata, structured data, sitemap, canonicals, map, forms, D1, Telegram, Functions, DNS and GSC were not redesigned or changed.

## Implementation

Modified:

- `layouts/index.html`
- `layouts/_default/single.html`
- `static/css/rnr-v2.css`
- `hugo.toml` — restored the exact approved telephone target in generated links
- Reusable RNR-DESIGN-V1 hero partials and component documentation
- `sonda-rank-and-rent-v4` Hero standard

Hero hierarchy on the homepage and all ten local landing pages:

1. One large approved graphical telephone CTA using `static/images/haskovo/hero-phone-button-approved.png`.
2. One white outlined `Изпрати запитване` button.

The redundant standard Hero telephone button was removed from HTML, not hidden with CSS. Header, footer and sticky telephone contact components remain intact.

## Build and static acceptance

- Clean Hugo build: PASS
- Generated pages: 18
- Sitemap URLs: 13
- Hero CTA count checks: PASS on homepage and all ten local pages
- Hero phone graphic count: exactly 1 per tested Hero
- Hero enquiry button count: exactly 1 per tested Hero
- Redundant Hero `.final-button-dark` telephone button: 0
- Hero telephone link: exactly 1 per tested Hero
- Approved telephone asset: preserved
- Sticky telephone CTA: preserved

## Responsive browser QA

- Rendered runs: 169
- Pages: 13
- Viewports: 320, 360, 375, 390, 412, 430, 468, 768, 1024, 1280, 1440, 1920 and 2560 px
- Layout containment failures: 0
- Document/body horizontal overflow failures: 0
- Hero CTA hierarchy failures: 0 across 143 homepage/local Hero runs
- Button containment and responsive wrapping: PASS

Screenshots were captured and visually reviewed for:

- Homepage at 390px and 1440px
- Stambolovo at 390px and 1440px

## Deployment gate

The correction is ready for a Git-connected feature-branch preview deployment. Production and `main` remain unchanged. Final production approval is still required.
