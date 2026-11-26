# Sonda Haskovo — Final Preview Report

**Status:** NOT FINAL — waiting for M6 native worker acceptance  
**Target:** `https://sondahaskovo.com/`  
**Repository:** `Jelefff/sondahaskovo`  
**Branch:** `redesign-rnr-v2-haskovo`

## Current implementation

The working tree contains the authorized local SEO and technical changes, including:

- homepage coverage/internal links;
- local pages for Димитровград, Харманли, Свиленград, Любимец, Симеоновград, Ивайловград, Минерални бани, Тополовград, Стамболово and Меричлери;
- deferred Маджарово;
- qualified map links for published locality pages;
- locality form preselection;
- unique local metadata and canonical URLs;
- BreadcrumbList and homepage Organization/Service JSON-LD;
- dynamic sitemap restricted to regular indexable pages;
- 404 description and `noindex`;
- approved large telephone CTA asset;
- telephone target `tel:+359898469626`;
- existing `/api/lead`, D1 binding and consent/anti-bot code preserved.

## Local build evidence

- Hugo build: PASS with `hugo --minify --cleanDestinationDir`.
- Generated page inventory: 13 indexable pages.
- Generated sitemap: 13 URLs.
- `lang="bg"`: PASS.
- Canonicals: PASS.
- Telephone assertion: PASS for generated pages.
- 404 `noindex`: PASS.
- Local site audit: PASS, exit code 0, no reported errors.

## Local qualification matrix

| Location | Decision | Evidence basis |
|---|---|---|
| Димитровград | Implemented | Existing approved local context and service-area relevance |
| Харманли | Implemented | Existing approved local context and service-area relevance |
| Свиленград | Implemented | Existing approved local context and service-area relevance |
| Любимец | Implemented | Official municipal context, E-80/A4 access, agricultural and river-area context |
| Симеоновград | Implemented | Official municipal water infrastructure and agricultural context |
| Тополовград | Implemented | Official agricultural land, settlements and rural-property context |
| Ивайловград | Implemented | Official Rhodope geography, remote settlements and terrain/access context |
| Минерални бани | Implemented | Official mineral-water and permitting context; mineral water explicitly separated from ordinary groundwater claims |
| Стамболово | Implemented | Official agricultural fund, water areas and settlement context |
| Меричлери | Implemented | Official city page and documented thermomineral-water context; resource is not used as a guarantee |
| Маджарово | Deferred | Official sources establish natural/river context, but not enough verified drilling-specific independent value without speculation |

## Current deployment status

- Feature branch commit: not created yet.
- Git push: not performed yet.
- Cloudflare Git preview: not deployed yet.
- Browser screenshots: not captured for the final uncommitted state.
- Pages Functions and `uses_functions = true`: not yet verified on a new preview.
- Production: unchanged.

## Approval gate

The site must remain at the final human approval gate until:

1. M6 produces 7/7 real target-specific worker records;
2. normalizer, aggregation and replay pass;
3. the feature branch is committed and pushed;
4. Cloudflare Git preview identity/build/Functions checks pass;
5. browser QA and screenshots pass at the required widths.
