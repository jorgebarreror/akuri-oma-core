---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: The operating heart of the product: the household's habitual shopping catalogue (Master List), the
---

# Feature — Smart Grocery (the shopping-habit core)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The operating heart of the product: the household's habitual shopping catalogue (Master List), the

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

WRITE INFO: > Folder: 05-features/smart-grocery/ · Level: L2 · Product owner: `AkuriMarket`
> (manifest 2026-09-07)
> The WHAT — conceptual, zero technology. The construction guide (persistence → backend →
> frontend trace) lives in `vertical.md`; the build/audit machinery is the per-technology
> orchestrator, not a doc.

## purpose

The operating heart of the product: the household's habitual shopping catalogue (Master List), the
audit of what is actually at home (Inspection), the store-grouped replenishment proposal
(ShoppingProposal), the active in-store checklist (PurchaseSession), and the habit dashboard
(Analytics). It prices against the exchange-rates/per-store rules owned by `price-intelligence`,
and consumes AI results from `ai-assistant`.

## capabilities (WHAT the feature is)

- **Master List (catalogue)** — central household product master data: `ProductDetail` with three
  specificity levels (**Generic / Branded / StoreSpecific**), barcode, staple flag, target vs
  current stock, per-store assignment, unit package, average consumption.
- **Home inspection** — fast ergonomic audit of what is at home vs the Master List (thumb-optimized
  toggles, deterministic); the AI text-ingest / voice / image modes are handled by `ai-capture` +
  `ai-assistant`, consumed here via artifacts/ports.
- **Shopping proposal** — replenishment order calculated from the Inspection, grouped by store, with
  estimated subtotals and totals (prices from `price-intelligence`).
- **Active purchase session** — mobile-optimized in-store checklist grouped by store; toggle items as
  they enter the cart; finish → records the purchase history with the user-category snapshot at time
  of purchase (anti-corruption: reclassifications in the Master List never rewrite past transactions).
- **Habit / analytics** — dashboard of the shopping habit: last shop date, stock health %, staple
  depletion risk, consumption over time (e.g. rice), brand distribution, monthly spend.

> **Anti-overlap:** pricing/taxes (rates, store rules, web price search, spread) live in
> `price-intelligence`; AI capture (voice/image/paste) in `ai-capture`; AI analysis (transcription,
> OCR, intent, receipt reconciliation) in `ai-assistant`. This feature orchestrates the Shopping
> domain using those capabilities through declared ports — no pricing or AI logic lives here.

## boundaries (what covers / what it does NOT; anti-overlap)

- Covers: catalogue + inspection + proposal + session + analytics of the household shopping vertical.
- Does NOT cover: full e-commerce storefront/checkout/payments/shipping; multi-household
  collaboration/roles; retail inventory/warehouse management (a business PIM/WMS, not a household
  catalogue); pricing engine (that is `price-intelligence`); AI processing (that is `ai-assistant`).
- Related-but-out-of-scope owning features: identity/account (`identity-auth`).

## functionalities (the SAME set used across the folder — never mix)

| # | Functionality | What it delivers (vertical) | Status |
|---|---------------|------------------------------|--------|
| F1 | catalog-management | ProductDetail / Master List master data (CRUD + lifecycle + 3 specificity levels + barcode + staple + target/stock) | declared/planned |
| F2 | home-inspection | Home audit: ergonomic toggles (deterministic) + ingest of AI-structured pantry state (from `ai-assistant`) | declared/planned |
| F3 | shopping-proposal | Replenishment order from the Inspection, grouped by store, subtotals + totals (prices via `price-intelligence` ports) | declared/planned |
| F4 | purchase-session | Active in-store checklist + finish → purchase history (user-category snapshot at purchase time) | declared/planned |
| F5 | analytic-habit | Dashboard / habit analytics, consumption, brand distribution (read-only over business data) | declared/planned |

## iteration scope (this build)

All functionalities (F1..F5) are declared/planned for the A3 build, via the per-technology
orchestrators on the `akuri-back` sandbox first (SQLite/Prisma adapters, in-memory fakes), then bound
to the integrated `akuri-market-backend` (Data Connect + Firestore). The construction guide per
functionality lives in `vertical.md`.

## references

- Construction guide: `vertical.md`.
- Pricing prices: `../05-features/price-intelligence/` (rates, rules, search).
- AI ingest: `../05-features/ai-capture/` (input) + `../05-features/ai-assistant/` (analysis).
- Prototype (intent source): `akuri-market-monorepo/prototype/compra-inteligente/`.
- Visual contract: `../docs/visual/_PROPUESTAVISUAL.html`.
- Manifest scope-include: `../00-manifest/00-project-manifest.md` §2.
- Orchestrators that execute the build: `../03-project-specs/backend/nestjs/orchestrators/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
