---
file: vertical.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: VERTICAL
summary: - Backend `src/modules/business-domains/pricing/` → F1 (rates), F2 (rules), F3 (search), F4 (engine/compare).
category: price-intelligence
scope: the price-intelligence specification
---

# Feature — Price Intelligence: Vertical Trace (the construction guide)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - Backend `src/modules/business-domains/pricing/` → F1 (rates), F2 (rules), F3 (search), F4 (engine/compare).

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

WRITE INFO: > Folder: 05-features/price-intelligence/ · Level: L2 · Companion of `README.md` (same functionalities).

## top-down (functionality → layer element)

| F | Functionality | Persistence | Backend (module/use-cases) | Endpoints | api-sdk | Frontend (page/section) |
|---|---------------|-------------|----------------------------|-----------|---------|--------------------------|
| F1 | exchange-rates | `akuri_pricing.exchange_rate` | `business-domains/pricing`: ExchangeRate entity + update/get use-cases, `RATES_PROVIDER` port, `PRICING_REPOSITORY` port | `GET /rates`, `PATCH /rates` | pending | pending (`modules/settings*` rates + core rates strip) |
| F2 | store-pricing-rules | `akuri_pricing.store_price_rule` | `business-domains/pricing`: StorePricingRule entity + CRUD/lifecycle use-cases | `GET /store-pricing-rules`, `PATCH /store-pricing-rules/:store` | pending | pending (`modules/settings*` store rules) |
| F3 | price-search | (external source cache) | `business-domains/pricing`: `PRICE_SEARCH` port adapter; search + map-to-catalogue use-case | `GET /prices/search?q=` | pending | pending (`modules/search*` price lookup) |
| F4 | price-comparison | (read-only over rates + rules + catalogue prices) | `business-domains/pricing`: domain-pure engine (calculatePrice, spread%, formatters) + compare use-case | `GET /prices/compare/:productId` | pending | pending (`modules/settings*` / `modules/dashboard*`) |

## bottom-up (layers → functionality)

- Backend `src/modules/business-domains/pricing/` → F1 (rates), F2 (rules), F3 (search), F4 (engine/compare).
- Frontend `src/app/modules/settings*` → F1/F2/F4 pages; `src/app/modules/search*` → F3.
- Cells F1..F4 are declared-not-built → "pending", not "absent".

## cross-module invariants

- `store_price_rule.storeName` must match a known store; the engine applies the pattern to compute the
  effective price (F4) using the current rates (F1).
- `price-search` (F3) resolves into `ProductDetail.priceUsd` used by `smart-grocery` proposal — assumes
  a logical FK, shared via the `PRICING_*` ports (no direct import into other modules).
- The pricing engine is **domain-pure** (rule `domain-pure`): zero IO, deterministic given (rate, rule,
  base price).

## completeness check

- Backend "done" per slice: orchestrator `--verify` passes + `tsc --noEmit` + `nest build` exit 0 + unit/e2e suites pass.
- Frontend "done": api-sdk contact + page rows real.
- "pending" = declared partial state, not a gap.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
