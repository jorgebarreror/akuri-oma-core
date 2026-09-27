---
file: construction-detail.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CONSTRUCTION_DETAIL
summary: - **Use-cases**: CRUD + lifecycle (archive/restore/suspend/purge), `setStock`, `findByBarcode`.
category: smart-grocery
scope: the smart-grocery specification
---

# Feature — Smart Grocery: Construction Detail (persistence → backend → frontend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - **Use-cases**: CRUD + lifecycle (archive/restore/suspend/purge), `setStock`, `findByBarcode`.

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

WRITE INFO: > Folder: 05-features/smart-grocery/ · Level: L2 · Companion of `README.md` + `vertical.md`.
> Describes, function-by-function, HOW each functionality travels the three layers.

---

## F1 — catalog-management (Master List)

### Persistence — table `akuri_catalog.product`
| Field | Type | Notes |
|---|---|---|
| id | cuid pk | generated-id |
| name | string | display name |
| category / userCategory | string | category + user reclassification (snapshot basis) |
| specificity | enum | Generic \| Branded \| StoreSpecific |
| brandName / storeName | string? | bound by specificity |
| packageUnit | string | e.g. "Paq 1kg" / "Lata 900g" |
| defaultTargetQty / currentStockQty | int | target vs on-hand |
| priceUsd | float | current unit price (from `price-intelligence`) |
| barcode | string? | unique where present |
| isStaple | bool | basic-good flag |
| averageConsumptionDays | int? | forecast input |
| audit-fields | — | createdBy/updatedBy/deletedBy/deletedAt/recordStatus/workflowStatus |

### Backend (`src/modules/business-domains/product-catalog/`)
- **Use-cases**: CRUD + lifecycle (archive/restore/suspend/purge), `setStock`, `findByBarcode`.
- **Ports**: `PRODUCT_REPOSITORY` (sandbox: Prisma; prod: Data Connect connector).
- **Endpoints**: `GET/POST /products`, `GET/PATCH/DELETE /products/:id`, lifecycle subroutes,
  `GET /products/by-barcode/:barcode`; pagination envelope.
- **DTOs**: `CreateProductDto`, `UpdateProductDto`, `ProductViewDto`. Zero-entities in controller.

### Frontend (`src/app/modules/master-list*`)
- **Page**: master-list (filter by specificity; add/edit drawer; stock chips; "Falta/Hay").
- **State**: `ProductListState` (list, filter, loading, selection) on a **data-service** (load vs write split).
- **api-sdk**: `productsApi.list/create/update/patch/remove/byBarcode`.
- **flow**: load on route enter → filters re-query via api-sdk → edit opens drawer → patch → refresh.

---

## F2 — home-inspection (toggle audit + ingest)

### Persistence — `akuri_inspection.inspection` + `.inspection_item`
- `inspection`: id, householdId, createdAt, audit-fields, `recordStatus`.
- `inspection_item`: id, inspectionId, productId (`→ product.id`, logical FK), `present: bool`,
  `snapshotUserCategory` (captured at audit time).

### Backend (`src/modules/business-operation/inspection/`)
- **Use-cases**: `createInspection` (open session), `toggleItem` (deterministic present flag),
  `setAll`, `ingestPantry` (consumes `ai-assistant` structured result via artifact → applies
  present/missing, deterministic-gated), `closeInspection` → feeds F3.
- **Ports**: `INSPECTION_REPOSITORY`; ingest reads via an `AI_PANTRY_RESULT` port (from `ai-assistant`).
- **Endpoints**: `POST /inspections`, `PATCH /inspections/:id/items/:productId`,
  `POST /inspections/:id/ingest`, `POST /inspections/:id/close`.

### Frontend (`src/app/modules/inspection*`)
- **Page**: inspection wizard (thumb-optimized toggles per product; batch "all present/all missing";
  AI-ingest trigger; summary "N faltan · M en casa").
- **State**: `InspectionState` (current session, toggles, counts).
- **api-sdk**: `inspectionsApi.create/toggleItem/ingest/close`.
- **flow**: enter screen → open/create inspection → tap toggles (deterministic, instant) → optional
  AI-ingest (loading state while `ai-assistant` responds) → close → proposal button.

---

## F3 — shopping-proposal (store-grouped replenishment)

### Persistence — `akuri_proposal.shopping_proposal` + `.shopping_proposal_item`
- `shopping_proposal`: id, derivedFromInspectionId, householdId, `status`
  (PREPARADO/APROBADO/IN_PROGRESS/FINALIZADO), totals (est), audit-fields.
- `shopping_proposal_item`: id, proposalId, productId, storeName, quantity, estPriceUsd, matched
  flag (for receipt later).

### Backend (`src/modules/business-operation/shopping-proposal/`)
- **Use-cases**: `generateFromInspection` (reads inspection → for each missing/in-target product,
  places it on the best store by effective price via `price-intelligence` ports → groups & subtotals),
  `approve`, `getCurrent`, `cancel`.
- **Ports**: `SHOPPING_PROPOSAL_REPOSITORY`; **inbound narrow ports** to `product-catalog`
  (read product/stock) and `pricing` (effective price) — cross-module wall, no direct import.
- **Endpoints**: `POST /shopping-proposals/generate-from-inspection`,
  `GET /shopping-proposals/current`, `PATCH /shopping-proposals/:id`.

### Frontend (`src/app/modules/shopping*`)
- **Page**: proposal summary (stores grouped with subtotals; estimate total) → "Iniciar compra".
- **State**: `ShoppingProposalState` (current proposal, store groups, totals).
- **api-sdk**: `shoppingProposalsApi.generateFromInspection/getCurrent/patch`.
- **flow**: from inspection "Generar propuesta" → builds grouped list → user approves →
  "Iniciar compra en tienda" → F4 active mode.

---

## F4 — purchase-session (active in-store checklist + history)

### Persistence — `akuri_purchase.purchase_session` + `.purchase_session_item` + `purchase_history`
- `purchase_session`: id, proposalId, householdId, status (IN_PROGRESS/FINISHED), storeName, cashTotal, audit-fields.
- `purchase_session_item`: id, sessionId, productId, quantity, priceUsd, purchased: bool.
- `purchase_history`: id, sessionId, productId, appliedUserCategory (**snapshot**), quantity,
  priceUsd, purchasedAt — the anti-corruption ledger (never rewritten by later reclassification).

### Backend (`src/modules/business-operation/purchase-session/`)
- **Use-cases**: `startFromProposal`, `togglePurchased`, `finish` (→ writes purchase_history with
  snapshot + finalizes status + returns receipt-ready summary for F5).
- **Ports**: `PURCHASE_SESSION_REPOSITORY`, `PURCHASE_HISTORY_REPOSITORY`.
- **Endpoints**: `POST /purchase-sessions/start`, `PATCH /purchase-sessions/:id/items/:productId`,
  `POST /purchase-sessions/:id/finish`.

### Frontend (`src/app/modules/shopping*` active mode)
- **Page**: active session (per-store checklist; tap-to-mark "Toque/En carrito"; running total).
- **State**: `PurchaseSessionState` (session, purchases toggle, spent).
- **api-sdk**: `purchaseSessionsApi.start/toggleItem/finish`.
- **flow**: "Iniciar compra" → active list → tap items → "Finalizar" → history written →
  redirect to scanner (`ai-capture`/`ai-assistant` receipt) for reconciliation.

---

## F5 — analytic-habit (dashboard / reporting)

### Persistence — read-only aggregation over `product` + `purchase_history`
- No write tables. Aggregates computed from `purchase_history` (consumption, brand distribution,
  stock health from `product.currentStockQty` vs `defaultTargetQty`).

### Backend (`src/modules/business-intelligence/reporting/`)
- **Use-cases**: `HabitOverviewUseCase` (last shop, stock health %, staple depletion),
  `ConsumptionUseCase` (e.g. rice kg/week over time), `BrandDistributionUseCase`.
- **Ports**: **narrow read-only query ports** (exported repo tokens, never writes).
- **Endpoints**: `GET /reports/habit-overview`, `GET /reports/consumption`,
  `GET /reports/brand-distribution`.

### Frontend (`src/app/modules/dashboard*` + `analytics*`)
- **Page**: dashboard (habit card, KPIs, quick actions) + analytics (consumption bar chart, brand
  distribution). Placeholders per visual contract until api-sdk binds.
- **State**: `ReportingState` (overview, consumption, brand) loaded via data-service.
- **api-sdk**: `reportsApi.habitOverview/consumption/brandDistribution`.
- **flow**: dashboard on enter → `reportsApi.habitOverview` → habit card + KPIs; analytics page →
  consumption + brand charts.

---

## Cross-layer ordering (build)
Scaffold modules (product-catalog → inspection → shopping-proposal → purchase-session → reporting),
bind persistence (migrate then boot), backend use-cases+endpoints+test, frontend pages via api-sdk.
Pricing and AI come from their own features via ports (cross-module wall).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
