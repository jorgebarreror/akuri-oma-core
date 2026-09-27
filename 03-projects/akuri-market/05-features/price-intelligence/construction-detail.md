---
file: construction-detail.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CONSTRUCTION_DETAIL
summary: `id`, `usdBcv`, `eurBcv`, `usdLibre`, `eurLibre?`, `bcvDate` (YYYY-MM-DD snapshot), audit-fields.
category: price-intelligence
scope: the price-intelligence specification
---

# Feature — Price Intelligence: Construction Detail (persistence → backend → frontend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: `id`, `usdBcv`, `eurBcv`, `usdLibre`, `eurLibre?`, `bcvDate` (YYYY-MM-DD snapshot), audit-fields.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Folder: 05-features/price-intelligence/ · Level: L2 · Companion of `README.md` + `vertical.md`.

---

## F1 — exchange-rates (BCV official + Libre/parallel)

### Persistence — `akuri_pricing.exchange_rate`
`id`, `usdBcv`, `eurBcv`, `usdLibre`, `eurLibre?`, `bcvDate` (YYYY-MM-DD snapshot), audit-fields.
Rates are **point-in-time snapshots** (a row per date) so history/quotes stay consistent.

### Backend (`src/modules/business-domains/pricing/` — pricing module)
- **Use-cases**: `getCurrentRates` (latest snapshot), `updateRates` (overwrite/dev entry),
  `listRateHistory`.
- **Ports**: `RATES_PROVIDER` (inbound: external/seed source of the pair), `PRICING_REPOSITORY`.
- **Endpoints**: `GET /rates`, `PATCH /rates`, `GET /rates/history`.
- **DTOs**: `RateDto`, `UpdateRateDto`.

### Frontend (`src/app/modules/settings*` + `core/` rates strip)
- **Section**: rates card in settings (editable BCV/Libre inputs, spread hero) + a compact
  `RatesStrip` used across pages (header).
- **State**: `RatesState` (current rates, spread %, isEditing) in `core/`.
- **api-sdk**: `ratesApi.getCurrent/patch`.
- **flow**: app boot → `ratesApi.getCurrent` → strip shows spread; settings lets user patch.

---

## F2 — store-pricing-rules (per real local store)

### Persistence — `akuri_pricing.store_price_rule`
`id`, `storeName` (unique, 6+ real stores), `rule` enum (`STORE_DEFAULT|USD_BCV|EUR_BCV|VES|LIBRE`),
`description?`, audit-fields.

### Backend (pricing module)
- **Use-cases**: `getRule(store)`, `upsertRule` (PATCH), `listRules`.
- **Ports**: `PRICING_REPOSITORY`.
- **Endpoints**: `GET /store-pricing-rules`, `PATCH /store-pricing-rules/:store`, `GET .../:store`.
- **Note**: already scaffolded in the A3 bootstrap (`PricingController`).

### Frontend (`src/app/modules/settings*` store rules)
- **Section**: "Norma de precios por tienda" (each store → rule badge); edit via dropdown/picker.
- **api-sdk**: `storePricingRulesApi.list/patchByStore`.

---

## F3 — price-search (web price lookup)

### Persistence — external-source cache `akuri_pricing.price_lookup`
`id`, `query`, `productId?` (logical FK to catalogue), `sourceStore`, `priceUsd`, `capturedAt`
(optional cache so repeat queries are cheap). The **source of truth is external** (web); the table
is a cache, not ownership of price truth.

### Backend (pricing module)
- **Use-cases**: `searchPrices(q)` — outbound via `PRICE_SEARCH` port (adapter to web/source,
  **probabilistic/web-fetch**, deterministic-gated), `resolveIntoCatalogue` (map result → unit price
  onto `ProductDetail.priceUsd`).
- **Ports**: `PRICE_SEARCH` (outbound; sandbox = stub returning seeded fixtures; prod = real source).
- **Endpoints**: `GET /prices/search?q=`, `POST /prices/search/apply` (apply → catalogue).
- **Rule**: web result is a **proposer**; the deterministic gate validates price shape/units before
  adopting (no garbage into catalogue).

### Frontend (`src/app/modules/search*`)
- **Page**: price-search (query input → results list with source + price → "Aplicar a producto").
- **State**: `PriceSearchState` (query, results, loading, applyTarget).
- **api-sdk**: `priceSearchApi.search/apply`.

---

## F4 — price-comparison (spread, dual currency, best-store)

### Persistence — none (pure computation over F1 + F2 + catalogue `priceUsd`).

### Backend (pricing module — domain-pure engine)
- **Domain-pure** (`rules/domain-pure`): zero IO.
  - `spread% = (usdLibre − usdBcv) / usdBcv * 100`.
  - `calculatePrice(baseUsd, pattern, rates)` → effective unit price per store rule.
  - `formatDual(usd)` → `{primary: "USD/EUR", secondary: "Bs."}` per current rate.
- **Use-cases**: `comparePrices(productId)` → best store + spread; `formatPrice`.
- **Endpoints**: `GET /prices/compare/:productId`.

### Frontend (`src/app/modules/settings*` spread hero + proposal price display)
- Consumption points: the **spread hero** (settings) and the **proposal item prices** (`smart-grocery`
  F3) both render through `price-intelligence` calculation; `formatDual` used across the app.
- **api-sdk**: `pricesApi.compare(productId)`.

---

## Cross-layer ordering (build)
Scaffold pricing module (exists in bootstrap) → bind `exchange_rate` + `store_price_rule`
persistence → engine (pure, TDD) → rates/rules endpoints → price-search port (stub→real) →
frontend settings + search + dual-currency formatting.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
