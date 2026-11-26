# SONDA HASKOVO — RNR DESIGN V2

## Status

The redesign was implemented on the feature branch and deployed to an isolated Cloudflare Pages preview.

**Preview approval gate:** open  
**Production:** unchanged  
**Merge to `main`:** not performed

## Preview

- Latest preview URL: https://d6555dc3.sondahaskovo.pages.dev
- Deployment ID: `d6555dc3-87c3-47ef-9b80-952b3746e7f7`
- Environment: Preview
- Branch: `redesign-rnr-v2-haskovo`
- Source commit: `41c3b6c`
- Cloudflare project: `sondahaskovo`
- Production branch: `main`
- Production deployment remained: `dc808bec-6a62-4a63-96c2-b9960aa19bb6`

Cloudflare preview responses returned `x-robots-tag: noindex`. Canonicals and sitemap URLs remain on `https://sondahaskovo.com/`.

## Git and baseline integrity

- Reported local baseline was reconciled against `origin/main`.
- Production repository baseline: `4a852290cdef7c585d36d55c3876139a835f948f`
- Feature branch commits:
  - `911d5f5` — baseline documentation
  - `d51dd85` — RNR V2 redesign
  - `1766ba1` — restored mobile sticky call behavior
- Existing stashes preserved:
  - `rnr-v2-working-before-production-baseline-rebase`
  - `pre-rnr-v2-baseline-2026-11-25`

## Design source of truth

- Reusable package: `/home/jeleff/rank-rent/design-systems/rnr-design-v1/`
- Archive SHA-256: `8382c54c98599c939494a38b19ba91f0fc3f369375c4ea13f5e75f4f3fbd698f`
- Package timestamp: November 18, 2026
- Public Sonda Pleven repository main commit verified earlier: `bdc6da3e9b20cc2a47278c11d5c507d7642f93dc`

The Haskovo implementation uses the reusable approved yellow/black industrial system rather than the obsolete Pleven V3.1 implementation.

## Assets

Downloaded directly from the supplied Google Drive file URLs and validated as real images, not HTML error pages:

- `logo-light.png` — PNG, 1000 × 333
- `logo-dark.png` — PNG, 1000 × 333
- `logo-alternative.png` — PNG, 1000 × 333
- `favicon.png` — PNG, 512 × 512
- `hero.webp` — WebP, 1672 × 941
- `worksite.webp` — WebP, 1672 × 941
- `coverage-concept.webp` — WebP, 1448 × 1086; used for visual reference only, not published as the geographic map

Optimized local paths:

- `static/images/brand/logo-light.png`
- `static/images/brand/logo-dark.png`
- `static/images/brand/logo-alternative.png`
- `static/images/brand/favicon.png`
- `static/images/brand/favicon-16.png`
- `static/images/brand/favicon-32.png`
- `static/images/brand/favicon-48.png`
- `static/images/brand/favicon-180.png`
- `static/images/brand/favicon-192.png`
- `static/images/brand/favicon-512.png`
- `static/images/haskovo/hero.webp`
- `static/images/haskovo/hero-640.webp`
- `static/images/haskovo/hero-960.webp`
- `static/images/haskovo/hero-1280.webp`
- `static/images/haskovo/worksite.webp`
- `static/images/haskovo/worksite-640.webp`
- `static/images/haskovo/worksite-960.webp`
- `static/images/haskovo/worksite-1280.webp`
- `static/images/haskovo/hero-phone-button-approved.png` — exact approved Pleven telephone CTA asset, reused locally

The old Haskovo image set was removed from the source tree.

## Implemented design

- Yellow/black industrial visual system
- Responsive hero with supplied drilling-machine illustration
- Existing H1 preserved: `Сондажи за вода в Хасково и областта`
- Existing supporting copy preserved
- Prominent yellow telephone strip
- Desktop and mobile header treatment
- Process and preparation sections
- Regional coverage section
- Accurate SVG coverage map
- Supporting worksite illustration with disclosure
- FAQ section
- Lead enquiry form
- Footer and legal/privacy links
- Mobile sticky call CTA
- Responsive local WebP image variants with explicit dimensions and `srcset`

## Telephone link correction

All malformed links such as `tel:+359****9626` were removed.

Central configuration:

- Display: `0898 469 626`
- Link target: `tel:+359898469626`

Verified across the header, hero CTA, yellow phone strip, lead area, footer, 404 page, sticky CTA and rendered output. The preview browser normalizes the plus sign in raw HTML as an entity, but the runtime telephone links resolve to the approved target.

## Geographic map

Generated map:

- `static/images/haskovo/coverage-map.svg`
- Documentation: `docs/haskovo-coverage-map.md`

The province boundary uses the geoBoundaries/Codex Haskovo Province boundary, ISO subdivision `BG-26`. Settlement coordinates were checked through the Open-Meteo geocoding service exposing GeoNames-derived place data.

Included settlements:

- Хасково
- Димитровград
- Харманли
- Свиленград
- Любимец
- Симеоновград
- Тополовград
- Ивайловград
- Меричлери
- Минерални бани
- Стамболово
- Маджарово

The map is a service-area illustration. Markers do not imply offices, addresses or local landing pages.

## Lead infrastructure

Preserved without backend source changes:

- `/api/lead`
- server-side validation
- anti-bot timing check
- D1 binding `LEAD_LEDGER`
- Telegram secret names
- migration and database contract
- attribution fields
- consent handling

Preview functional check:

- Empty JSON `POST /api/lead` returned HTTP 400.
- Response was the expected validation error.
- No valid synthetic lead was submitted.

## SEO and URL checks

Preserved indexable URLs:

- `/`
- `/ceni/`
- `/politika-za-poveritelnost/`

Verified:

- HTTPS production canonicals
- production-hosted sitemap
- production-hosted robots
- exactly one H1 on core pages
- title and description output
- HTTP 404 behavior for unknown routes
- 404 `noindex`
- no preview URLs in sitemap
- no Pleven references in Haskovo source
- no malformed telephone links
- no old image paths in the redesigned build

## Build and performance

Local build command:

```text
hugo --minify --cleanDestinationDir
```

Result:

- Hugo `0.165.0 extended`
- successful build
- 8 generated pages
- 26 static files
- JavaScript syntax checks passed
- `git diff --check` passed

Lighthouse homepage results:

| Environment | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 95 | 91 | 100 | 100 | 3.0 s | 0 | 40 ms |
| Desktop | 100 | 91 | 100 | 100 | 0.7 s | 0 | 0 ms |

Mobile LCP is above the requested 2.5-second laboratory target and remains a performance refinement item.

## Browser QA evidence

Screenshots are stored under `docs/qa/screenshots/`:

- `home-360.png`
- `home-390.png`
- `home-430.png`
- `home-1440.png`
- `pleven-390.png`
- `pleven-1440.png`
- `side-by-side-390.png`
- `side-by-side-1440.png`

Local and deployed browser checks were performed at 360, 390, 430 and 1440 px. The hero image loaded successfully and the drilling machinery remained visible in the tested compositions.

## Changed files

Main implementation files:

- `hugo.toml`
- `layouts/index.html`
- `layouts/_default/baseof.html`
- `layouts/_default/single.html`
- `layouts/404.html`
- `content/ceni.md`
- `content/politika-za-poveritelnost.md`
- `static/css/site.css`
- `static/css/rnr-v2.css`
- `static/js/site.js`
- `static/images/brand/*`
- `static/images/haskovo/*`
- `docs/haskovo-coverage-map.md`
- `docs/qa/*`

Protected backend files were not changed:

- `functions/api/lead.js`
- `functions/_middleware.js`
- `wrangler.toml`
- `migrations/0001_leads.sql`

## Skill update

`sonda-rank-and-rent-v4` was updated to use the November 18, 2026 RNR-DESIGN-V1 package as the default visual baseline and to document:

- approved hero behavior
- yellow telephone strip
- sticky mobile CTA
- image-selection and illustration disclosure rules
- logo handling
- geographic map generation
- responsive typography
- SEO preservation
- Cloudflare Git-build compatibility
- Pages Functions packaging requirements

## Mandatory telephone CTA correction

The Haskovo hero now reuses the original approved Pleven structure:

- `.hero-phone-wrap`
- clickable `.hero-phone-image` anchor
- supplied approved CTA PNG asset
- responsive full-width proportions
- telephone icon and number `0898 469 626`
- target `tel:+359898469626`

The full graphic is clickable. The corrected mobile screenshot shows the large black telephone component with the same icon, number treatment, proportions and decorative marks as Pleven.

Deployed computed values:

- At 390 px: CTA anchor `display: block`, `width: 339px`, `height: 113px`, `padding: 0`, `line-height: 0`; image `339 × 113px`.
- At 1440 px: CTA anchor `display: block`, `width: 828.75px`, `height: 276.25px`; image uses the same aspect ratio.
- The black pill, white telephone icon and number are contained in the approved RGBA asset, so the anchor itself correctly has transparent background and zero padding.

## Sticky CTA correction

The mobile sticky call CTA was corrected with an explicit mobile media-rule override. Deployed-preview browser inspection confirmed:

- `position: fixed`
- `display: flex`
- `bottom: 12px` before safe-area addition
- `left: 12px`
- `right: 12px`
- visible sticky component uses `.sticky-cta.final-sticky`

The previous `position: static` finding is resolved in deployment `d6555dc3`.

## Comparison evidence

Actual browser screenshots were captured for both production Pleven and the corrected Haskovo preview at 360, 390, 430, 768, 1440 and 1920 px:

- `docs/qa/screenshots/corrections/pleven-*.png`
- `docs/qa/screenshots/corrections/haskovo-*.png`
- `docs/qa/screenshots/corrections/side-by-side-*.png`

The component geometry and visual treatment match the approved Pleven CTA. Haskovo intentionally differs in logo, H1, supporting copy and supplied Haskovo drilling image.

## Remaining deviations from approved Pleven

- Haskovo uses approved local brand assets and Haskovo-specific imagery/content.
- Haskovo does not copy Pleven-only benefit claims or geographic text.
- The final human visual approval gate remains open.
- Existing laboratory mobile LCP remains 3.0 s, above the 2.5 s target; this is a performance refinement, not a CTA or functional blocker.

No production deployment or merge to `main` was performed.
