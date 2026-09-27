---
file: supradomains.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SUPRADOMAINS
summary: Supradomains are defined **per layer** because each layer answers a different architecture:
category: 00-manifest
scope: the 00-manifest specification
---

# Supradomains — Organization by Layer (L2)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Supradomains are defined **per layer** because each layer answers a different architecture:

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

WRITE INFO: > File: 00-manifest/supradomains.md
> Level: L2 (project) · Area: A2 declares · Governs placement of modules/pages across layers.
> Source of truth for WHY a module/page lives where it lives. Reference from the manifest §2.

Supradomains are defined **per layer** because each layer answers a different architecture:

- **Backend** — hexagonal NestJS slices grouped by *business/technical responsibility*.
- **Frontend** — Angular standalone workspace grouped by *route/feature surface*; it does NOT mirror
  the backend supradomains.

These two organizations are INDEPENDENT. The same business capability lives in DIFFERENT supradomains
depending on the layer.

## 1. Backend supradomains (hexagonal NestJS)

> Semantics: group = a responsibility tier; a module is a self-contained hexagonal slice
> (entity → use-cases → port → adapter → controller). Grouping is navigational; it does NOT create
> an import layer.

| Supradomain | Place here (WHAT) | Do NOT place here |
|-------------|-------------------|-------------------|
| `core-services` | Cross-cutting/technical services the business depends on: auth/IAM (Firebase Auth), users/household profile, config. | Business domain modules, master-data catalogs. |
| `support-services` | Technical support capabilities without direct business semantics: media/file (receipt images), notifications, seed-only utilities. | Master data of a business domain. |
| `business-domains` | **MASTER DATA + principal entities** with grocery/commerce business meaning: `product-catalog` (Master List), `pricing` (rates + store rules). | Cross-cutting technical services. |
| `business-operation` | **OPERATIONAL / transactional flows** that execute the shopping process end-to-end: `inspection`, `shopping-proposal`, `purchase-session`, `receipt-analysis`. | Technical services. |
| `business-workflow` | Cross-entity workflow/orchestration steps spanning operations (state machines between operations). | Single-entity CRUD. |
| `platform-services` | Platform infrastructure exposed to the business (multi-tenancy, config, feature-flags). | Modules with business semantics. |
| `role-services` | Role/permission/authorization services. | Identity persistence (that is core). |
| `business-gap` | Deliberate, declared gaps awaiting a build. | Real implemented modules. |
| `business-intelligence` | **Analytics/reporting/BI** over the business data: dashboard, habit analytics, consumption, brand distribution, spread. Read-only aggregations. | Raw operational CRUD, master-data edits. |

### Decision rule (backend) — ask in order; first matching group wins
1. Cross-cutting technical capability the business *depends on*? → `core-services` (auth, household).
2. Support utility without business semantics? → `support-services` (media, notifications).
3. Master data / principal entity that GIVES the operation its data? → `business-domains`
   (product-catalog, pricing).
4. Transactional flow that EXECUTES a business process using master data? → `business-operation`
   (inspection, shopping-proposal, purchase-session, receipt-analysis).
5. Spans/coordinates multiple operations? → `business-workflow`.
6. Read-only aggregation/dashboard over business data? → `business-intelligence` (reporting).
7. Platform/tenant/framework infra exposed to business? → `platform-services`.
8. Role/permission/authorization? → `role-services`.
9. Declared future capability not yet built? → `business-gap`.

## 2. Frontend supradomains (Angular standalone)

> Semantics: group = how the UI navigates and shares. NOT a mirror of the backend.

| Supradomain (anti-corruption naming) | Place here | Example |
|--------------------------------------|-----------|---------|
| `core` | App-level singletons: config, http interceptor, auth/guard, api base URL | `src/app/core/` |
| `modules` | **Feature pages** (one folder per functional page); talks to backend ONLY through the api-sdk | `src/app/modules/` (dashboard, master-list, inspection, shopping, scanner, analytics, settings) |
| `shared/api-sdk` | The ONLY backend contact: orval-generated typed client from the backend OpenAPI | `src/app/shared/api-sdk/` |
| `shared/design` | Design system: tokens, global css, theme, reusable components, showcase | `src/app/shared/design/` |
| `shared/layouts` | Shared page shells (app shell with bottom-nav + router-outlet) | `src/app/shared/layouts/akuri-shell` |

### Frontend ↔ backend mapping (traceability, NOT identity)
A frontend page often consumes several backend supradomains (e.g. dashboard reads
`business-intelligence/reporting` + `business-domains/product-catalog`). That is correct.

## 3. Declared placements in AkuriMarket (current)

### Backend — akuri-back (sandbox)
| Module | Supradomain | Why |
|--------|-------------|-----|
| `product-catalog` | `business-domains` | Master List / ProductDetail master data (3 specificity levels, barcode, staple). |
| `pricing` | `business-domains` | ExchangeRates + StorePricingRule + PricingPattern; the domain-pure pricing engine. |
| `inspection` | `business-operation` | Home audit toggles (deterministic) + AI text-ingest (probabilistic propose). |
| `shopping-proposal` | `business-operation` | Replenishment order generated from inspection, grouped by store. |
| `purchase-session` | `business-operation` | Active in-store checklist + finish → purchase history snapshot. |
| `receipt-analysis` | `business-operation` | AI receipt OCR + reconciliation vs proposal + stock update. |
| `reporting` | `business-intelligence` | Dashboard/habit analytics, consumption, brand distribution, spread. |
| `household` (profile) | `core-services` | Household identity/profile (Firebase uid join). |
| `iam` | `core-services` | Auth capability (Firebase Auth). |

### Frontend — akuri-front (declared)
| Surface | Supradomain | Why |
|---------|-------------|-----|
| `modules/dashboard*` | `modules` | Functional page: the habit dashboard. |
| `modules/master-list*` | `modules` | Functional page: catalogue CRUD. |
| `modules/inspection*` | `modules` | Functional page: home audit wizard. |
| `modules/shopping*` | `modules` | Functional page: proposal + active session. |
| `modules/scanner*` | `modules` | Functional page: AI receipt analysis. |
| `modules/analytics*` | `modules` | Functional page: analytics. |
| `modules/settings*` | `modules` | Functional page: rates + store pricing rules. |
| `core/` singletons | `core` | App-level config/auth/interceptor. |
| `shared/api-sdk` | `shared/api-sdk` | Generated client. |
| `shared/design/*` | `shared/design` | Design system (OMA tokens + ds-* components). |
| `shared/layouts/*` | `shared/layouts` | App shell (header + bottom-nav + router-outlet). |

## 4. Change rule
Adding/renaming/reorganizing a module or page MUST first resolve its supradomain with the decision
rule above, then update this file + the instance-pool + re-run the deterministic gates of every
referencing feature/how-to.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
