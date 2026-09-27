---
file: vertical.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: VERTICAL
summary: Feature vertical trace for smart-grocery — the construction guide per functionality (persistence → backend → frontend → back).
category: smart-grocery
scope: the smart-grocery specification
---

# Feature — Smart Grocery: Vertical Trace (the construction guide)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: <!-- Pricing (rates/rules/search) and AI (OCR/reconcile) are NOT duplicated here; they live in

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

WRITE INFO: > Folder: 05-features/smart-grocery/ · Level: L2 · Companion of `README.md` (same functionalities.

## top-down (functionality → layer element — core iteration

| F | Functionality | Persistence | Backend (module/use-cases) | Endpoints | api-sdk | Frontend (page/section) |
|---|---------------|-------------|----------------------------|-----------|---------|--------------------------|
| F1 | catalog-management | `akuri_catalog.product` | `business-domains/product-catalog`: ProductDetail (3 specificity) CRUD + lifecycle use-cases, `PRODUCT_REPOSITORY` port | `GET/POST /products`, `GET/PATCH/:id`, `DELETE/:id`, lifecycle subroutes | pending | pending (`modules/master-list*`) |
| F2 | home-inspection | `akuri_inspection.inspection` + `...item` | `business-operation/inspection`: toggle (deterministic), set-all use-cases; consumes `ai-assistant` structured pantry via artifacts/port; `INSPECTION_REPOSITORY` port | `POST /inspections`, `PATCH /inspections/:id/items/:productId` | pending | pending (`modules/inspection*`) |
| F3 | shopping-proposal | `akuri_proposal.shopping_proposal` + `...item` | `business-operation/shopping-proposal`: generate-from-inspection (groups by store, subtotals; prices via `price-intelligence` ports), approve; `SHOPPING_PROPOSAL_REPOSITORY` port | `POST /shopping-proposals/generate-from-inspection`, `GET /shopping-proposals/current`, `PATCH /shopping-proposals/:id` | pending | pending (`modules/shopping*`) |
| F4 | purchase-session | `akuri_purchase.purchase_session` + `...item` + `purchase_history` | `business-operation/purchase-session`: start-from-proposal, toggle purchased, finish→ writes history (user-category snapshot); `PURCHASE_SESSION_REPOSITORY` + `PURCHASE_HISTORY_REPOSITORY` ports | `POST /purchase-sessions/start`, `PATCH /purchase-sessions/:id/items/:productId`, `POST /purchase-sessions/:id/finish` | pending | pending (`modules/shopping*` active mode) |
| F5 | analytic-habit | read-only over `product` + `purchase_history` | `business-intelligence/reporting`: `HabitOverviewUseCase` + `ConsumptionUseCase` via narrow read-only query ports | `GET /reports/habit-overview`, `GET /reports/consumption`, `GET /reports/brand-distribution` | pending | pending (dashboard + analytics) |

<!-- Pricing (rates/rules/search) and AI (OCR/reconcile) are NOT duplicated here; they live in
price-intelligence and ai-assistant features and are consumed via narrow ports (cross-module wall). -->

## bottom-up (layers → functionality)

Every A3 element traces back to exactly one functionality above:
- Backend `src/modules/business-domains/product-catalog/` → F1.
- Backend `src/modules/business-operation/inspection/` → F2 (ingest from `ai-assistant` artifact).
- Backend `src/modules/business-operation/shopping-proposal/` → F3 (prices from `price-intelligence` ports).
- Backend `src/modules/business-operation/purchase-session/` → F4.
- Backend `src/modules/business-intelligence/reporting/` → F5.
- Frontend cells F1..F5 are declared-not-built → "pending", not "absent".

## cross-module invariants

- `inspection_item.productId` ↔ `product.product.id` (logical FK).
- F3 proposal prices resolve through `price-intelligence` (rates + store rules), NEVER written here.
- F4 finish: `purchase_history.appliedUserCategory` is a SNAPSHOT — reclassifications never rewrite
  past transactions (anti-corruption).
- AI (pantry ingest for F2, receipt reconciliation handled by `ai-assistant`) is a probabilistic
  proposer behind a declared deterministic gate — the test suite, never the model (L1 rule 9).

## completeness check

- Backend "done": orchestrator `--verify` + `tsc --noEmit` + `nest build` exit 0 + unit/e2e suites pass.
- Frontend "done": api-sdk contact + page rows real.
- "pending" cells are the declared partial state, not a gap, while documented as such.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
