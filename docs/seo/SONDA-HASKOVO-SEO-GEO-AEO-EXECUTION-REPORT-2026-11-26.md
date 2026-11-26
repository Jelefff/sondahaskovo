# SONDA HASKOVO — SEO / GEO / AEO Execution Report

**Дата:** 26 ноември 2026 г.  
**Проект:** `https://sondahaskovo.com`  
**Repository:** `Jelefff/sondahaskovo`  
**Branch:** `redesign-rnr-v2-haskovo`  
**Статус:** `PARTIAL / BLOCKED AT ORCHESTRATED EXECUTION / HUMAN APPROVAL REQUIRED`

---

## 1. Executive summary

Извършена е частична, доказателствена SEO/GEO/AEO интеграция за Sonda Haskovo, базирана на наличната validated Sonda Burgas integration и на реално проверени локални файлове, production HTML, текущ preview HTML, GSC evidence и native read-only adapter tools.

Пълният orchestrated worker execution не беше заявен като изпълнен. M5A integration readiness остава `BLOCKED`, тъй като active adapter-ът няма приетия M4.1 normalizer, а активният orchestrator path не предоставя всички изисквани worker роли.

Извършени са безопасни независими действия:

- създадени са три локални страници;
- добавени са internal links от homepage coverage секцията;
- добавено е locality prefill в lead формата;
- добавен е homepage Organization + Service JSON-LD;
- sitemap template-ът е разширен за всички regular pages;
- извършени са Hugo build, HTML parsing, content quality, content humanize и local site audit проверки;
- production инфраструктурата не е променяна;
- backlink work не е стартиран;
- няма commit, push или preview deployment след последните SEO промени.

Работата трябва да спре на final human approval gate.

---

## 2. Scope and safety boundaries

### Обхват

- Production сайт: `https://sondahaskovo.com`
- Feature branch: `redesign-rnr-v2-haskovo`
- Предложени локални страници:
  - Димитровград
  - Харманли
  - Свиленград
- SEO, GEO, AEO, internal linking, structured data, sitemap и content quality.

### Забранени или неизвършени действия

- Не е променян `main`.
- Не е променян production сайтът.
- Не са променяни DNS, GSC, D1, Telegram или production `/api/lead`.
- Не е стартирано backlink discovery, outreach или link purchasing.
- Не е patch-ван active SEO adapter-ът.
- Не е копиран M4.1 normalizer в active adapter-а.
- Не е създаван replacement orchestrator.
- Не са измисляни keyword volumes, rankings, reviews, credentials, projects, depth, yield или prices.

---

## 3. Integration readiness

| Компонент | Статус | Доказателство / ограничение |
|---|---:|---|
| Validated Sonda Burgas M4.1 integration | PASS | 7/7 workers, 7/7 contract-valid outputs, 19 deduplicated findings, evidence/provenance/replay PASS |
| Active M5A operational canary | BLOCKED | Active adapter няма M4.1 normalizer; `seo-page` не е наличен в текущия active worker path |
| Active registry | PASS / READ-ONLY | `default_mode: read-only`; `activation: manual-approval-required` |
| Active script manifest | PASS | Native scripts и allowlist проверени |
| Full seven-worker Haskovo execution | BLOCKED | Не може да бъде заявен без разрешена adapter промяна |
| Money Hat executable SEO workflow | NOT VERIFIED | Намерена е Measurement MVP документация, но не и executable SEO worker |
| `avoid-ai-writing` | EXECUTED | Native `content_humanize.py` върху трите нови Markdown страници |
| Native local technical audit | EXECUTED | `local_site_audit.py` върху локалния Hugo output |
| Production crawl/GSC refresh | LIMITED | Налични са реални GSC evidence; няма извършена нова пълна external crawl measurement |

### Validated integration conclusion

Validated Sonda Burgas evidence доказва, че integration-ът е работил в изолиран staging контекст. Това не доказва, че същият orchestrated path е активен и готов за Haskovo. Поради това Haskovo execution-ът е докладван като partial и blocked, а не като пълен worker run.

---

## 4. GSC baseline

Реално наличното GSC evidence за `sc-domain:sondahaskovo.com` е ограничено.

### Current period

- Clicks: `0`
- Impressions: `11`
- CTR: `0`
- Average position: `10.818181818181818`

### Previous period

- Clicks: `0`
- Impressions: `3`
- CTR: `0`
- Average position: `3.3333333333333335`

### Observed query

- Query: `сондажи за вода хасково`
- Clicks: `0`
- Impressions: `1`
- Average position: `25`

### Top observed pages

- `/` — 9 impressions; average position `11.88888888888889`
- `/ceni/` — 7 impressions; average position `15.142857142857142`
- `/politika-za-poveritelnost/` — 2 impressions; average position `16.5`

Тези стойности не са достатъчни за надеждни claims за ranking growth, search volume, CTR opportunity size или AI-citation probability.

---

## 5. SEO findings and fixes

### Finding SEO-01 — Local page coverage was missing

- **Evidence:** Haskovo repository имаше homepage, `/ceni/` и privacy page, но нямаше квалифицирани local landing pages за предложените населени места.
- **Recommendation:** Създаване на ограничен набор от различими local pages с factual-safe локален контекст.
- **Implementation:** Създадени:
  - `content/sondaji-dimitrovgrad.md`
  - `content/sondaji-harmanli.md`
  - `content/sondaji-svilengrad.md`
- **QA:** Hugo генерира трите страници; всяка има title, description, canonical, H1 и различим текст.
- **Status:** `PASS — local implementation`, с оставащ human editorial review.

### Finding SEO-02 — Sitemap беше hardcoded

- **Evidence:** Старият sitemap template съдържаше само homepage, `/ceni/` и privacy page.
- **Recommendation:** Sitemap да използва regular pages вместо ръчно изброяване.
- **Implementation:** `layouts/sitemap.xml` вече обхожда `.Site.RegularPages`.
- **QA:** Локалният sitemap съдържа:
  - `/`
  - `/politika-za-poveritelnost/`
  - `/sondaji-dimitrovgrad/`
  - `/sondaji-svilengrad/`
  - `/sondaji-harmanli/`
  - `/ceni/`
- **Status:** `PASS — local build`, live preview verification `NOT RUN`.

### Finding SEO-03 — Internal linking към local pages липсваше

- **Evidence:** Coverage списъкът на homepage не е съдържал links към landing pages.
- **Recommendation:** Добавяне на links само към квалифицирани страници.
- **Implementation:** Добавени са links към Димитровград, Харманли и Свиленград.
- **QA:** Links са налични в генерирания homepage HTML.
- **Status:** `PASS — local HTML QA`.

### Finding SEO-04 — Locality preselection липсваше

- **Evidence:** Lead form полето `locality` не е имало page-specific value.
- **Recommendation:** Запазване на съществуващия API contract и добавяне на Hugo front matter prefill.
- **Implementation:** `value="{{ .Params.locality | default "" }}"` в `layouts/_default/baseof.html`.
- **QA:** Local pages имат `locality` front matter; production API и D1 не са променяни.
- **Status:** `PASS — source/build`, browser form submission `NOT RUN`.

### Finding SEO-05 — Structured data беше ограничена до breadcrumbs

- **Evidence:** Existing non-home pages използваха breadcrumb JSON-LD; homepage нямаше explicit Organization/Service graph.
- **Recommendation:** Добавяне на factual-safe business identity и service-area graph без измислен адрес, reviews или credentials.
- **Implementation:** Homepage Organization + Service JSON-LD:
  - `Organization`: Сонда Хасково;
  - `Service`: Пробиване на сондажи за вода;
  - `areaServed`: Област Хасково;
  - contact telephone от site configuration.
- **QA:** Native local audit отчита JSON-LD syntax без schema errors.
- **Status:** `PASS — local syntax QA`.

### Finding SEO-06 — Homepage image audit отчете missing alt

- **Evidence:** Native local audit отчете един image без alt.
- **Recommendation:** Да се добави конкретен, достъпен alt текст.
- **Implementation:** Hero telephone image получи alt `Обади се на 0898 469 626`.
- **QA:** Повторният local audit не отчита missing image alt.
- **Status:** `PASS`.

### Finding SEO-07 — 404 template нямаше meta description

- **Evidence:** Native local audit отчете missing meta description само за `404.html`.
- **Recommendation:** Добавяне на description, като страницата остане `noindex`.
- **Implementation:** Добавен е meta description; `noindex` е запазен.
- **QA:** Source change е направен; повторен audit след последната промяна не е извършен преди iteration limit.
- **Status:** `PARTIAL — source changed, final re-audit pending`.

---

## 6. Keyword-to-URL map

Поради липсата на достатъчно GSC или validated keyword-volume evidence, картата е intent-based. Не съдържа измислени обеми или ranking claims.

| Intent cluster | Primary URL | Status | Notes |
|---|---|---:|---|
| сондажи за вода Хасково | `/` | PASS | Primary Haskovo city money page |
| пробиване на сондаж за вода Хасково | `/` | PASS | Homepage service identity |
| цена за сондаж за вода | `/ceni/` | PASS | Commercial supporting page |
| сондажи за вода Димитровград | `/sondaji-dimitrovgrad/` | PROVISIONAL | Locality-specific page |
| сондажи за вода Харманли | `/sondaji-harmanli/` | PROVISIONAL | Locality-specific page |
| сондажи за вода Свиленград | `/sondaji-svilengrad/` | PROVISIONAL | Locality-specific page |
| сондажи в други населени места в област Хасково | `/` | PASS | Coverage copy without unsupported doorway pages |

Не е създадена отделна страница за всяко предложено населено място, защото independent-value qualification не е завършена за всички.

---

## 7. Geographic entity architecture

### Primary entity

- Brand: Сонда Хасково
- Primary service: Пробиване на сондажи за вода
- Primary geography: Хасково
- Service area: Област Хасково
- Primary money page: Homepage `/`

### Proposed regional entity set

- Хасково
- Димитровград
- Харманли
- Свиленград
- Любимец
- Симеоновград
- Тополовград
- Ивайловград
- Минерални бани
- Стамболово
- Меричлери
- Маджарово

### Qualification status

| Location | Page | Qualification | Reason |
|---|---|---:|---|
| Хасково | `/` | QUALIFIED | Primary city money page and verified service geography |
| Димитровград | `/sondaji-dimitrovgrad/` | PROVISIONAL | Page created with official municipal geography reference |
| Харманли | `/sondaji-harmanli/` | PROVISIONAL | Page created with official municipal geography reference |
| Свиленград | `/sondaji-svilengrad/` | PROVISIONAL | Page created with official municipal geography reference |
| Любимец | Not created | NOT QUALIFIED | No independent-value content review completed |
| Симеоновград | Not created | NOT QUALIFIED | No independent-value content review completed |
| Тополовград | Not created | NOT QUALIFIED | No independent-value content review completed |
| Ивайловград | Not created | NOT QUALIFIED | No independent-value content review completed |
| Минерални бани | Not created | NOT QUALIFIED | No independent-value content review completed |
| Стамболово | Not created | NOT QUALIFIED | No independent-value content review completed |
| Меричлери | Not created | NOT QUALIFIED | No independent-value content review completed |
| Маджарово | Not created | NOT QUALIFIED | No independent-value content review completed |

### Local-page anti-doorway rule

Local pages използват различен verified context, достъп и practical customer questions. Не се използват механично сменени имена на населени места върху еднакъв template. Допълнителни страници трябва да бъдат създавани само след independent-value qualification.

---

## 8. GEO implementation

### Implemented

- Ясна business identity: Сонда Хасково.
- Ясна primary service: Пробиване на сондажи за вода.
- Ясна service area: Област Хасково.
- Homepage Organization + Service JSON-LD.
- Self-contained paragraphs в local pages.
- Семантични headings и HTML текст без зависимост от JavaScript за основното съдържание.
- Internal links между homepage, local pages и pricing page.
- Factual-safe ограничения за depth, price, yield и ground conditions.

### Not claimed

- Не е гарантирано включване в Google AI Overviews, AI Mode, ChatGPT Search, Perplexity, Copilot или Gemini.
- Не е измервана AI citation visibility.
- Не са добавяни fabricated reviews, credentials, projects или experience claims.

### External sources used for local context

- Община Димитровград — географско положение.
- Община Харманли — общинска информация.
- Община Свиленград — географско положение.

Източниците са включени в самите локални Markdown страници като visible source references.

---

## 9. AEO implementation

### Implemented answer topics

Homepage и local pages дават директни, самостоятелно разбираеми отговори на въпроси за:

- от какво зависи цената;
- какъв достъп е необходим;
- каква информация е нужна за първи разговор;
- може ли предварително да се обещае дълбочина;
- как се уточняват ground conditions;
- какво влияе върху диаметъра и обсадната тръба;
- работи ли се в конкретно населено място или село.

### Structured FAQ decision

Не е добавена отделна FAQPage schema. Видимото съдържание е налично, но FAQ rich results не се приемат като гарантирани и не е добавен markup без допълнителна validated schema decision.

### Unsupported claims avoided

- гарантирана вода;
- гарантирана дълбочина;
- гарантиран дебит;
- универсална цена на метър;
- предварително groundwater prospecting;
- geophysical prospecting;
- pump/equipment installation;
- borehole cleaning;
- standalone inspections;
- legal/documentation services.

---

## 10. Money Hat SEO summary

### Located evidence

Намерени са Money Hat Measurement MVP документи в:

- `/home/jeleff/audit/sondapleven-b42-baseline/`
- `/home/jeleff/audit/sondapleven-b42-staging/`
- `/home/jeleff/audit/sondapleven-b42-predeploy/`

Документите описват lead attribution/ledger prerequisites, D1 binding `LEAD_LEDGER` и server-side lead flow.

### Execution status

`NOT VERIFIED` — не е намерен отделен executable Money Hat SEO skill/workflow в активната installed skill registry.

### Applied commercial principles

- Homepage остава primary money page.
- Telephone CTA остава визуално prominent.
- Lead form е наличен на homepage и local pages.
- Locality preselection е добавено.
- `/ceni/` е supporting commercial page.
- Internal authority distribution е подобрена чрез coverage links.
- D1, Telegram и `/api/lead` са оставени непроменени.
- Backlink work остава paused.

---

## 11. Content quality and avoid-ai-writing

Native `content_humanize.py` е изпълнен върху трите нови Markdown страници.

| Page | Change count | Invisible characters | Status |
|---|---:|---:|---:|
| Димитровград | 0 | 0 | PASS |
| Харманли | 0 | 0 | PASS |
| Свиленград | 0 | 0 | PASS |

### Editorial checks

- FACT TEST: `PASS WITH SOURCE REVIEW REQUIRED`
- LOCALITY TEST: `PASS — pages use distinct locality context`
- HUMAN LANGUAGE TEST: `PASS — no automatic humanization changes`
- SEARCH INTENT TEST: `PASS — commercial informational intent`
- INDEPENDENT VALUE TEST: `PROVISIONAL — final human editorial approval required`

---

## 12. Before / after technical SEO comparison

| Area | Before | After local implementation | Status |
|---|---|---|---:|
| Local landing pages | None for the selected three locations | 3 pages generated | PASS local |
| Homepage internal links | Coverage names were not linked | 3 qualified local links added | PASS |
| Locality form prefill | Empty on every page | Hugo locality-based prefill | PASS source/build |
| Homepage JSON-LD | No Organization/Service graph | Organization + Service graph | PASS syntax |
| Sitemap | Hardcoded three URLs | Home + all regular pages | PASS local build |
| Image alt coverage | One missing alt detected | Hero alt added | PASS audit |
| 404 meta description | Missing | Added; noindex retained | PARTIAL final re-audit pending |
| Production deployment | Unchanged | Unchanged | PASS safety |
| GSC configuration | Unchanged | Unchanged | PASS safety |
| D1 / Telegram / API | Unchanged | Unchanged | PASS safety |

---

## 13. Local build and native QA

### Hugo build

- Hugo version: `v0.165.0-76a5e1880ab46688155b02e99bab9be2a6134492+extended`
- Pages: `11`
- Static files: `27`
- Build result: `PASS`

### Native tools executed

- `fetch_page.py` — production and previous preview fetches.
- `parse_html.py` — production, preview and local generated pages.
- `content_quality.py` — local generated pages.
- `content_humanize.py` — three new Markdown pages.
- `local_site_audit.py` — local generated site.

### Local audit result

After the hero alt correction:

- No missing image alt finding remained.
- Homepage JSON-LD parsed without schema errors.
- Remaining finding was 404 missing meta description; source correction was then applied.
- Final post-correction audit was not completed before the tool iteration limit.

---

## 14. Preview and deployment status

### Previous preview

- URL: `https://d6555dc3.sondahaskovo.pages.dev`
- Deployment ID: `d6555dc3-87c3-47ef-9b80-952b3746e7f7`
- Source commit: `41c3b6c`
- Status: Active before the current SEO changes.

### Current SEO preview

- Deployment: `NOT RUN`
- Preview URL after current SEO changes: `NOT AVAILABLE`
- Cloudflare Git-build verification: `NOT RUN`
- Pages Functions verification: `NOT RUN`
- Browser screenshot QA after current SEO changes: `NOT RUN`

No preview URL should be claimed for the current uncommitted SEO state.

---

## 15. Commit and repository status

- Branch: `redesign-rnr-v2-haskovo`
- Commit after SEO changes: `NOT CREATED`
- Push after SEO changes: `NOT CREATED`
- Merge to `main`: `NOT DONE`

### Intended changed files

- `content/sondaji-dimitrovgrad.md`
- `content/sondaji-harmanli.md`
- `content/sondaji-svilengrad.md`
- `layouts/_default/baseof.html`
- `layouts/index.html`
- `layouts/sitemap.xml`
- `layouts/404.html`
- `hugo.toml` — telephone value remains subject to final verification

---

## 16. Open issues and blockers

1. Active M5A integration remains blocked.
2. Full seven-worker execution cannot be claimed.
3. Money Hat executable SEO workflow was not verified.
4. Current SEO changes are not deployed to a new Cloudflare preview.
5. Final browser screenshot QA is pending.
6. Cloudflare Pages Functions and lead form verification are pending.
7. Final source verification of the requested telephone link `tel:+359898469626` is pending; the last verified build still exposed the masked configured value.
8. The three local pages remain provisional until final editorial and human approval.
9. Additional locations must not be published without independent-value qualification.
10. Final post-correction local audit should be rerun.

---

## 17. Final approval gate

The work is ready only for the next controlled phase:

1. Verify the telephone configuration and generated `tel:` links.
2. Review the three local pages manually.
3. Run final native audit after the 404 correction.
4. Commit only to `redesign-rnr-v2-haskovo`.
5. Push the feature branch.
6. Deploy an isolated Cloudflare Pages preview.
7. Verify preview HTTP responses, sitemap, canonical URLs, JSON-LD, forms and Pages Functions.
8. Capture desktop and mobile screenshots.
9. Present preview evidence for human visual and content approval.
10. Do not merge to `main` or modify production without separate explicit approval.

**Final status: `STOPPED AT HUMAN APPROVAL GATE`.**
