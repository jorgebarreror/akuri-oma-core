---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 00_PROJECT_MANIFEST
summary: Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.
category: 00-manifest
scope: the 00-manifest specification
---

# Project Manifest — AkuriMarket Ecosystem

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.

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

WRITE INFO: > File: 00-manifest/00-project-manifest.md
> Produced by: how-to-write-a-manifest.template.md
> Level: L2

Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.

## 1. Purpose

AkuriMarket is a **smart grocery / household shopping assistant** for Venezuelan households:
it manages the household's habitual shopping catalogue (Master List), audits what is actually
at home (Inspection), generates a store-grouped replenishment proposal (ShoppingProposal),
executes it as an active in-store checklist (PurchaseSession), and reconciles the receipt via AI
(ReceiptAnalysis) — all priced against the real Venezuelan exchange-rate reality (BCV official,
Libre/parallel, per-store pricing rules).

It is a mobile-first product: the primary client surface is a Capacitor-wrapped mobile app
(Android + iOS) over an Angular web surface, backed by a single NestJS backend and Firebase
identity + persistence.

## 2. Scope-Includes (what it covers)

- **Master List (product catalogue)** — the household's habitual staples: `ProductDetail` with
  three specificity levels (**Generic / Branded / StoreSpecific**), barcode, staple flag,
  target vs current stock, per-store assignment, unit package.
- **Home Inspection** — fast ergonomic audit of what is at home vs the Master List (thumb-optimized
  toggles), plus an **AI text-ingest** mode that structures "what you have / what you lack" from
  unstructured text emitted by other AI agents (vision, voice, WhatsApp/Telegram notes).
- **Shopping Proposal** — replenishment order calculated from the Inspection, grouped by store,
  with estimated subtotals and totals.
- **Active Purchase Session** — mobile-optimized in-store checklist grouped by store; toggle items
  as they enter the cart; finish → records the purchase history with the user-category snapshot at
  time of purchase.
- **AI Receipt Analysis** — camera/scan simulation; AI extracts receipt lines and reconciles them
  against the proposal (matched/unexpected, price differences); updates the Master List stock.
- **Venezuelan Pricing Engine** — the differentiating capability: `ExchangeRates` (BCV official +
  Libre/parallel), `StorePricingRule` per store (6+ real local stores), pricing patterns
  (`USD_BCV`/`EUR_BCV`/`VES`/`LIBRE`/`STORE_DEFAULT`), spread % computation, and dual-currency
  display (USD/EUR primary + Bs. secondary).
- **Analytics / Habit** — dashboard of the shopping habit: last shop date, stock health %, staple
  depletion risk, consumption over time (e.g. rice), brand distribution, monthly spend, spread.
- Client surface: **mobile (Capacitor: Android + iOS) primary** over an **Angular web** surface.

> **Organization**: modules and pages are grouped into **per-layer supradomains** — see
> `00-manifest/supradomains.md`. Backend and frontend use DIFFERENT supradomain sets.
> **Source layout**: every layer has three canonical roots `core` / `modules` / `shared` — see
> `00-manifest/source-layout.md`.
> The **persistence → backend → frontend** vertical chain holds for each feature (each feature is a
> vertical slice).

## 3. Scope-Excludes (explicitly out of scope)

- **Full e-commerce storefront** — checkout/payments/shipping/carrier integrations are OUT of scope
  (this is a personal/household shopping assistant, not a storefront).
- **Multi-user / multi-household collaboration** — the product is single-household oriented; identity
  (Firebase Auth) is present but multi-household sharing/roles are NOT in the first iteration.
- **Inventory/warehouse management** of a retail business — the Master List is a household catalogue,
  not a retail PIM/WMS.
- **Non-Venezuelan pricing** — the pricing engine is Venezuela-specific (BCV/Libre); other currencies
  as display only.
- **Server-side-only capabilities** with no product/value client surface.
- Historical data or infrastructure operations not tied to a product's vertical slice.

## 4. Feature derivation

Each feature derives from the product within scope: it serves the AkuriMarket shopping-habit purpose.
Every feature is a vertical slice — persistence + backend + frontend + workflows + tests.
The features live under `05-features/` (one folder per feature: README = requirement, vertical = trace).

## 5. References

- Client expectation / prototype (intent source): `akuri-market-monorepo/prototype/compra-inteligente/`
  (the AI-Studio prototype, used as a guide of INTENT, not as copyable code).
- Visual contract: `docs/visual/_PROPUESTAVISUAL.html`.
- Authoring: `how-to-write-a-manifest` (this form), `01-principles/01-metamodel.md`,
  `01-principles/02-methodology.md`.
- Lexicon: `03-definitions/` (`feature`, `functionality`, `architecture`, `engineering`, `test`, `override`).
- Methodology exemplar: `akuri-oma-specifications/invesnetwork/` (the A2 mirror this project follows).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
