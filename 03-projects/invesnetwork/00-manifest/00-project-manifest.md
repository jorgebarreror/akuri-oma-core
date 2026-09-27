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

# Project Manifest — InvesNetwork Ecosystem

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

InvesNetwork is a real-estate ecosystem: a set of independent product applications —
each serving a real-estate business function — orchestrated by a central **launcher / SSO
hub** (Passport), so agents, investors, and buyers manage the full property lifecycle across
the ecosystem with one verified identity.

## 2. Scope-Includes (what it covers)

- Passes (InvesPassport) as the single entry point, SSO hub, and app launcher of the ecosystem.
- The ecosystem applications, each an independent product with its own client surface (web, mobile):
  - `InvesAgent` (property, CRM, listings, offers, appointments, reports, communication)
  - `InvesFlow` (tasks, workflows, recurrence, schedule)
  - `InvesMarket` (property marketplace, search, listing, places, analytics)
  - `InvesValue` (valuation & appraisal, evaluator, financial, MLS, intelligence)
  - `InvesCapital` (lending & financing, disbursement flow, risk, portfolio)
  - `InvesConnect` (directory, RFQ quotes, business opportunities, reputation)
  - `InvesPassport` (launcher/SSO, identity, roles, subscriptions, capabilities, KYC)
  - `InvesInspect` (inspections, multimedia, geolocation, reports)
  - `InvesRental` (rentals, lease control, financials, maintenance tickets)
  - `InvesBiz` (business opportunities, projects, investment, directory, reports)
  - `InvesTask` (tasks, workflows, calendar, templates, reports)
  - `InvesBase` (sandbox: page generator, component tester, layout preview, mock data, integration tests)
  - `InvesAdmin` (admin panel: users, roles, permissions, config, monitoring, audit)
  - `InvesPublic` (public portal: property showcase, public search, lead capture)
  - `InvesSeed` (seed/master data management: catalog, geo, initial config, import/export)
- **InvesCommerce** (inventory/commerce capability, 2026-09-05): product catalog (PIM-lite: SKU/barcode,
  variations, categories), multi-warehouse real-time stock (on-hand/reserved/available), inbound
  (purchase orders, reception, suppliers), outbound (deliveries, deductions, adjustments), movement
  audit-trail, reorder/alert, valuation (FIFO/average/ABC) and reporting. Owns the IMS vertical
  (scope-include); builds as backend vertical slices first, frontend to follow per product.

> **Organization**: modules and pages are grouped into **per-layer supradomains** — see
> `00-manifest/supradomains.md` (definition, decision rule, current placements). Backend and
> frontend use DIFFERENT supradomain sets because each obeys its own architecture.
> **Source layout**: every layer has three canonical roots `core` / `modules` / `shared` — see
> `00-manifest/source-layout.md` for what goes in each, per layer.
- The **persistence → backend → frontend** vertical chain for each product (each feature is a vertical slice).
- Client surface per product: **web (Angular primary) and/or mobile (Capacitor: Android and iOS)**.

## 3. Scope-Excludes (explicitly out of scope)

- Non-real-estate verticals that are NOT owned by a declared product — e-commerce remains out of
  scope EXCEPT the inventory/commerce capability owned by `InvesCommerce` (declared above). Other
  logistics/healthcare/travel still excluded.
- Identity/authorization concerns other than Passport's own — owned by `InvesPassport`.
- Investment/portfolio/fund internals beyond InvesCapital's scope — owned by `InvesCapital`.
- Server-side-only capabilities with no product/value client surface — owned by no product.
- Historical data, backups, or infrastructure operations not tied to a product's vertical slice.

## 4. Feature derivation

Each feature derives from a product within scope: it serves exactly one product's purpose
(e.g. `Passes` owns identity/SSO; `InvesAgent` owns property+CRM). Every feature is a vertical
slice — persistence + backend + frontend + workflows + tests. No standalone "pieces".
The features live under `05-features/` (one folder per feature: README = requirement, vertical = trace).

## 5. References

- Client expectation (product/DTA docs): `docs/architecture/products/DTA-*.md` in the
  invesnetwork-monorepo.
- Authoring: `how-to-write-a-manifest` (this form), `01-principles/01-metamodel.md`,
  `01-principles/02-methodology.md`.
- Lexicon: `03-definitions/` (`feature`, `functionality`, `architecture`, `engineering`, `test`, `override`).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
