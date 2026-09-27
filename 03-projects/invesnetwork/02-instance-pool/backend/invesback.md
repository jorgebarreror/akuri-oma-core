---
file: invesback.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: INVESBACK
summary: invesback, the sandbox NestJS 11 backend inside the invesnetwork monorepo.
layer: backend
technology: nestjs
instance: invesback, the sandbox NestJS 11 backend inside the invesnetwork monorepo.
repo-location: invesnetwork-monorepo/invesback/
path: src/main.ts
entry-point: src/main.ts (bootstrap), compilado a dist/main.js.
status: declared
ruleset: [invesnetwork-angular-page]
---

# Instance — invesback (NestJS — sandbox)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — invesback, the sandbox NestJS 11 backend inside the invesnetwork monorepo.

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

WRITE INFO: > File: 02-instance-pool/backend/invesback.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — invesback, the sandbox NestJS 11 backend inside the invesnetwork monorepo.
   Sandbox de pruebas: verifica la eficacia de la metodología. NO es un backend real de
   producción; no maneja datos reales. **Persistence policy**: the sandbox NEVER connects to
   Data Connect (`persistence.dataconnect`) nor to the operational Firestore/Cloud SQL of the
   ecosystem — it would alter real data. Its relational persistence is the sandbox instance
   `persistence.sqlite-prisma` (SQLite file + Prisma), so it runs "as real as possible" against
   a real DB engine while staying fully isolated from production data.

2. **repo-location** — `invesnetwork-monorepo/invesback/`

3. **entry-point** — `src/main.ts` (bootstrap), compilado a `dist/main.js`.

4. **naming** — instance named `invesback` in code/scripts/config; modules under
   `src/modules/<supradomain>/<name>/`; controllers expose `/<name>`.

5. **version-reality** — declared `backend.nestjs.api` / NestJS 11 (`@nestjs/core ^11.0.1`);
   real CLI resolved in-instance `node_modules/.bin/nest` → 11.0.24. Declared matches real.

6. **independent-core** — confirmed: the sandbox is a separate core from the integrated
   `invesnetwork-backend` instance (own ports/adapters, bootstrap, data scope); building a
   module here never creates an import layer between instances.

## modules (built via orchestrate-create-module)

- `src/core/health/` — placeholder health (from bootstrap); lives in `src/core/` (inherent system
  functionality, per `00-manifest/source-layout.md` — NOT a business module); wired in app.module.
- `src/modules/core-services/user/` — first OMA module, scaffolded + minimal controller;
  build+boot verified (2026-09-03): `GET /user` → `{"ok":true,"module":"user"}`.
- `src/modules/business-domains/product-catalog/` — **PIM-lite (InvesCommerce F1)** rebuilt
  2026-09-05 (moved from `support-services/catalog`, renamed → `product-catalog`): former scaffold
  ping (GET /catalog) REPLACED by the product master-data module. `Product`
  entity (dual-status, PIM fields: sku/barcode/name/description/unit/unitCostCents), core CRUD +
  lifecycle use-case sets, in-memory port adapter, thin bilingual controller `GET/POST /products` +
  lifecycle, exports `PRODUCT_REPOSITORY`, unit tests (10 suites / 11 tests). Verified:
  `tsc --noEmit` 0 errors, `nest build` RC=0, `check.py --verify`
  (orchestrate-create-principal-entity, product simple) VERIFY-OK.
- `src/modules/business-domains/inventory-stock/` — **IMS core (InvesCommerce F2/F3/F4/F6)**
  rebuilt 2026-09-05 (moved from `core-services/inventory`, renamed → `inventory-stock`): former
  scaffold ping (GET /inventory) REPLACED by the stock engine. `Warehouse`
  entity (simple principal-entity, dual-status) with CRUD+lifecycle sets → `/warehouses`.
  Stock engine: `StockBalance` (product×warehouse: onHand/reserved/available) + `StockMovement`
  ledger (IN/OUT/ADJUST append-only, audit trail F4) under one token
  `INVENTORY_STOCK_REPOSITORY`; use-cases StockIn, StockOutDeduct (F6; optional refType
  delivery-note/direct-exit + refId, idempotence via DuplicateMovementError), StockAdjust (F3),
  StockTransfer (F3; OUT+IN shared `transfer` refId, idempotent), BalanceFindAll, MovementFindAll;
  thin controller `/stock`, `/stock/movements`, `/stock/in`,
  `/stock/out`, `/stock/adjust`, `/stock/transfer`. **Cross-module deduction (2026-09-05):**
  `DELIVERY_NOTE_REFERENCE`
  port in inventory-stock is served by `DeliveryNoteReferenceAdapter` (consumes delivery-notes repo via
  its exported `DELIVERY_NOTE_REPOSITORY` token); `StockOutDeductUseCase` validates the delivery
  note exists before deducting and rejects duplicate refId — `InventoryStockModule` imports
  `DeliveryNotesModule` (port-only, no direct service imports). Exports
  `WAREHOUSE_REPOSITORY` + `INVENTORY_STOCK_REPOSITORY` (consumed by reporting). Verified:
  `tsc --noEmit` 0 errors,
  `nest build` RC=0, `jest inventory-stock delivery-notes` PASS (incl.
  insufficient-stock, deduction vs delivery-note, missing-note, idempotence, adjust, transfer);
  `check.py --verify` (warehouse simple) VERIFY-OK.
- `src/modules/business-intelligence/reporting/` — **read-only BI/dashboard (InvesCommerce F9,
  view-1 backer)** added 2026-09-05. Dedicated reporting module (avoids coupling KPIs into
  inventory-stock): port `INVENTORY_REPORTING_QUERY` (narrow, read-only) + adapter consuming
  product-catalog's `PRODUCT_REPOSITORY` and inventory-stock's `INVENTORY_STOCK_REPOSITORY`
  (exported tokens; cross-module via ports only). `InventoryOverviewUseCase` → KPIs (total
  products, total on-hand units, total value cents = Σ onHand×unitCost, stock-out, low-stock) +
  7-day entries/exits series. Thin controller `GET /reports/inventory-overview` (read-only,
  no writes). Verified: `tsc --noEmit` 0 errors, `nest build` RC=0, `jest` 3 suites / 3 tests
  PASS (value, stock-out, series); full suite 63 suites / 113 tests PASS.
- `src/modules/business-operation/orders/` — **purchase-orders module** created via
  `orchestrate-create-module` in **with-principal-entity mode** (2026-09-03) — Socratic gate PASS,
  scaffold + `PurchaseOrder` entity (dual-status, workflow DRAFT→IN_PROGRESS→COMPLETED/CANCELLED),
  core CRUD + lifecycle (soft-delete/archive/restore/suspend/purge) use-cases, in-memory port adapter,
  full CRUD controller `purchase-orders` with bilingual swagger. Verified: `nest build` RC=0,
  boot OK, `POST/GET/GET:id/PATCH/DELETE` + duplicate→409 + validation→400 live-probed.
- `src/modules/business-domains/invoice/` — module created via `orchestrate-create-module`
  (2026-09-03) — Socratic gate PASS (instance `invesback`, supradomain `business-domains`,
  module `invoice`, CLI Nest 11.0.24) + scaffold via `build.py` + `check.py --verify`
  (complete skeleton + wiring) + build+boot verified:
  `GET /invoice` → `{"ok":true,"module":"invoice"}`. Later extended (2026-09-04) into a full
  master-detail principal entity: `invoice` (master) + `invoice-item` (detail, FK `invoiceId`),
  dual use-case sets (`core/` + `lifecycle/`), in-memory port adapter, thin controller + bilingual
  swagger, unit + e2e tests. Verified: `npm run build` RC=0 + `npx jest` (36 tests) +
  `npm run test:e2e` (9 tests) + HTTP probes (409 duplicate, 404 unknown, soft-delete `{success:true}`).
- `src/modules/business-operation/delivery-notes/` — **delivery-notes master-detail** module
  (scaffold 2026-09-04, reconstructed 2026-09-05 per fix pipeline). **status-ownership:
  recordStatus=independent, workflowStatus=inherited** (delivery-note-item mirrors the master's
  workflow, own record lifecycle). Entities `delivery_note` + `delivery_note_item` (FK
  `deliveryNoteId`), dual use-case sets (`core/` + `lifecycle/`, detail via `find-by-delivery-note`
  nested, no standalone find-all), in-memory port adapter, thin controller + bilingual swagger
  with nested routes `POST/GET /delivery-notes/:id/items`, unit tests (20 suites incl. delivery).
  Verified 2026-09-05: `check.py --verify` VERIFY-OK, `nest build` RC=0, `npx jest` all 39 suites
  (76 tests) PASS, boot + live probes OK (POST create, nested item POST, GET with items,
  item soft-delete, note delete).
- `src/modules/core-services/iam/` — **minimal auth module** (2026-09-04). Auth lives in FIREBASE
  (synchronized with `invesnetwork-backend` — same project/uid/credentials); the user PROFILE is
  stored in sandbox SQLite via Prisma (`iam.prisma-user.repository`). Ports: `AUTH_PROVIDER`
  (`iam.firebase-auth.adapter` — verifyIdToken/createUser/getUserByEmail/refresh via Admin SDK +
  securetoken) + `USER_REPOSITORY` (Prisma SQLite). Use-cases: sign-in (login + google via token),
  register, refresh-token, send-password-reset, validate-email, validate-phone. Thin controller
  `POST /auth/{login,google,register,refresh-token,recovery-password,validate-email,validate-phone}`
  (bilingual swagger, PATCH-only / zero-entities). Verified: build RC=0, `npx jest iam` 11 tests,
  live probes: register validation→400, without Firebase→500 IAM_CONFIGURATION_ERROR, bad token→401.
- `src/modules/business-domains/subscriptions/` — **subscriptions module (InvesPassport F1+F2)**,
  rebuilt 2026-09-06 into the full feature (replaces the initial generic scaffold). TWO principal
  entities + two ports + Prisma/SQLite adapters:
  - **`Plan`** (catalog of available plans): name/code/billingPeriod(MONTHLY|YEARLY)/priceCents,
    workflow enum extended with `ACTIVE`; `isActive()` = recordStatus ACTIVE + workflow ACTIVE;
    port `PLAN_REPOSITORY` → `PrismaPlanRepository` (`findAvailable()`), CRUD+lifecycle use-case
    sets (+`PlanFindAvailableUseCase`), bilingual controller `/plans` incl. **`GET /plans/available`**
    (solo planes vigentes).
  - **`Subscription`** (subscriber × plan control): `subscriberId` (stable firebaseUid from
    core-services/iam), `planId`, `startDate`, `endDate`; business behavior `isActiveAt()`/`overlaps()`;
    port `SUBSCRIPTION_REPOSITORY` → `PrismaSubscriptionRepository` (`findBySubscriber()`);
    use-cases validate **plan exists+vigente** (PlanNotFoundError/PlanNotActiveError), **endDate >
    startDate** (SubscriptionDateError) y **sin solapamiento activo** (SubscriptionOverlapError);
    bilingual controller `/subscriptions` incl. `GET /subscriptions/subscriber/:subscriberId`.
  - Prisma schema: models `Plan` + `Subscription` (audit-fields golden rule), migration
    `20260906151056_add_subscription_models`. Verified: `npm run build` RC=0, all how-to gates PASS
    (entity/domain-errors/use-cases/endpoint for plan+subscription), boot OK + live probes
    (create plans 201, `/plans/available` ACTIVE-only, create sub 201, date 400, plan-missing 404,
    overlap 409, suspend plan→409 PlanNotActiveError, `/plans/available` excludes suspended,
    per-subscriber list). Exports `PLAN_REPOSITORY` + `SUBSCRIPTION_REPOSITORY`.
  - Feature declared A2: `05-features/subscriptions/` folder (README + vertical.md) (rule 10).
  - Tests: 22 unit suites / 33 tests CO-LOCATED next to their use-cases
    (`application/use-cases/{core,lifecycle}/{plan,subscription}/*.use-case.spec.ts` — law of
    proximity, how-to-create-test; behavior-gate PASS; covers plan-exists/active, date window,
    overlap, find-available, find-by-subscriber) + e2e `test/subscriptions.e2e-spec.ts` + data home
    `test/fixtures/subscriptions.fixtures.ts` (how-to-create-e2e-test, 13 tests PASS, port
    overrides → in-memory adapters, no DB writes). Full suite: `npm test` 86 suites / 149,
    `npm run test:e2e` 3 suites / 22, `npm run build` RC=0.
- **GOLDEN RULES added (A2 `rules/`, now 12):** `audit-fields` (every record carries createdBy/
  updatedBy/deletedBy/deletedAt + createdAt/updatedAt alongside recordStatus+workflowStatus) and
  `pagination` (every list endpoint returns the uniform `{items,total,page,limit,totalPages}`
  envelope via one canonical shared file).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
