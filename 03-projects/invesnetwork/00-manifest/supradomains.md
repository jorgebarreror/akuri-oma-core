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

- **Backend** — hexagonal NestJS slices grouped by *business/technical responsibility* (a module
  in a given group may depend on modules in the same or more central groups, but grouping itself is
  for navigation and does NOT create an import layer).
- **Frontend** — Angular standalone workspace grouped by *route/feature surface* (functional pages
  in `modules/`, singletons in `core/`, design in `shared/design/`); the frontend does NOT mirror the
  backend supradomains — it groups pages the way the UI navigates, not how services are organized.

These two organizations are INDEPENDENT. The same business capability (e.g. inventory) lives in
DIFFERENT supradomains depending on the layer.

## 1. Backend supradomains (hexagonal NestJS)

> Semantics: group = a responsibility tier; a module is a self-contained hexagonal slice
> (entity → use-cases → port → adapter → controller). Grouping is navigational; it does NOT create
> an import layer (cross-module contact only via shared ports).
> **Cross-industry test**: a capability belongs to `main` if ANY new application in ANY industry
> would need it to exist and run. Domain-agnostic machinery that is not itself a platform capability
> belongs to `engines`; process orchestration belongs to `orchestration`. Everything else is either
> an optional enhancer (`analytics`) or industry-specific (`industry`, `business`, `market`,
> `operational`).
>
> Reusable (cross-industry): `main`, `orchestration`, `engines`, `analytics` (optional).
> Industry-specific (here: real estate): `industry`, `business`, `market`, `operational`.

| Supradomain | Place here (WHAT goes) | Do NOT place here |
|-------------|------------------------|-------------------|
| `main` | **MUST-have platform capabilities** every application needs regardless of industry — the "bones" of any new app: identity/auth/users, communications (email/sms/push/notification), brand config. | Process orchestration (own supradomain), domain-agnostic engines (own supradomain), industry master data, optional enhancers. |
| `orchestration` | **Process orchestration end-to-end**: workflow design-time/governance, the automation execution arm, the policy/rules engine, scheduler. Generic engines stay in `engines/` and are consumed here via port tokens. | MUST-have identity/comm substrate, domain-agnostic engines, industry master data. |
| `engines` | **Domain-agnostic `@Global()` cross-cutting engines**, each exposed through a port token (idempotency, outbox, saga, workflow, query). Consumed cross-module; no REST surface of their own. | Business flows, industry master data, orchestration policy. |
| `analytics` | **Optional cross-industry enhancers** — improve an app but it can run without them: AI, analytics, dashboards, reports, intelligence, bridge, VIO. | MUST-have platform capabilities, industry-specific modules. |
| `industry` | **Industry master data + principal entities** for the SPECIFIC industry (here: real estate): property, listing, MLS, portfolio, project, closing, investment, directory, places, materials, offer, inspection, evaluator, rental, marketplace. | Cross-cutting technical services, optional enhancers. |
| `business` | **Products & services the platform sells** and the flows that monetize them: commerce (the single sellable catalog — subscriptions, advertisements, add-ons, sellable services), advertising, payments, subscription. | Technical services, platform capabilities, operational execution. |
| `market` | **Commercialization & client-relationship surfaces** of the industry: marketing (client acquisition), crm (client relationship / sales pipeline), cms (content surfaces of the ecosystem's sites). | Platform capabilities. |
| `operational` | **Operational execution + traceable records of operations** — domain-specific end-to-end: documents, participants, ledger, notes, approvals, transaction-record, operational-file, appointment, brokerage, task, legal, calendar, file. Operational execution entities live here even when cross-industry (precedent: `appointment`, `task`, `legal`, `calendar`, `file`). | Platform capabilities, master data, process orchestration. |

### Decision rule (backend) — ask in order; first matching group wins

1. **Would ANY new application (any industry) need this to exist and run?** → `main`
   (identity/auth, users, communications, brand config).
   *Exception: process orchestration lives in its own supradomain (rule 2); operational execution
   entities live in `operational` (rule 6) even when cross-industry (precedent: `appointment`, `task`, `legal`, `calendar`, `file`).*
2. **Is it process orchestration** (workflow design-time/governance, automation, rules, scheduler)?
   → `orchestration`.
3. **Is it master data / a principal entity of THIS industry?** → `industry`
   (property, listing, MLS, portfolio, project, closing, investment, marketplace, …).
4. **Is it a commercialization or client-relationship surface** (acquisition / CRM /
   discovery / content)? → `market` (marketing, crm, cms).
5. **Is it a product/service the platform SELLS, or a flow that monetizes it?** → `business`
   (commerce catalog, advertising, payments, subscription).
6. **Is it operational execution of THIS industry?** → `operational`
   (documents, approvals, ledger, appointment, brokerage, task, legal, calendar, file, …).
7. **Is it a domain-agnostic cross-cutting engine exposed via a port token?** → `engines`
   (idempotency, outbox, saga, workflow, query).
8. **Is it an optional enhancer an app can run without?** → `analytics`
   (AI, analytics, dashboards, reports, intelligence, bridge, VIO).

## 2. Frontend supradomains (Angular standalone)

> Semantics: group = how the UI navigates and shares. NOT a mirror of the backend.

| Supradomain (anti-corruption naming) | Place here | Example |
|--------------------------------------|-----------|---------|
| `core` | App-level singletons: config, http interceptor, auth/guard, api base URL | `src/core/` |
| `modules` | **Feature pages** (one folder per functional page); talks to backend ONLY through the api-sdk | `src/modules/` (e.g. `product-catalog-page`, `stock-page`, `warehouse-page`) |
| `shared/api-sdk` | The ONLY backend contact: orval-generated typed client from the backend OpenAPI | `src/shared/api-sdk/` |
| `shared/design` | Design system: tokens, global css, theme, reusable components, showcase | `src/shared/design/` |

### Frontend ↔ backend mapping (traceability, NOT identity)

A frontend page often consumes several backend supradomains (e.g. a stock page reads
`industry/investment` and `core/substrate`). That is correct: the frontend
groups by UI surface, the backend by responsibility. The API-SDK is the only coupling point.

## 3. Declared placements in InvesNetwork (current)

(reference only — the concrete instance registry is `02-instance-pool/<layer>/<tech>.md`)

### Backend — invesnetwork-backend (REAL)
| Module | Supradomain | Why |
|--------|-------------|-----|
| `identity/{iam,user,consent,invitation,kyc,network,organization,team,brand}` | `main` | MUST-have identity/auth + brand config for ANY application. |
| `communications/{chat,email,inbox,inquiry,messaging,notification,push,sms,interactions}` | `main` | MUST-have communication channels for ANY application. |
| `orchestration/{automation,rules,scheduler,workflow}` | `orchestration` | Process orchestration end-to-end: design-time/governance, automation, rules, scheduler. |
| `engines/{idempotency-engine,outbox-engine,query-engine,saga-engine,workflow-engine}` | `engines` | Domain-agnostic `@Global()` cross-cutting engines consumed via port tokens. |
| `ai`, `dashboards`, `intelligence`, `reports` | `analytics` | Optional cross-industry enhancers. |
| `industry/{closing,directory,evaluator,inspection,investment,listing,marketplace,materials,mls,offer,places,portfolio,project,property,rental}` | `industry` | Real-estate industry master data + principal entities. |
| `business/{advertising,commerce,payments,subscription}` | `business` | Products/services the platform sells + monetization flows. |
| `market/{cms,crm,marketing}` | `market` | Commercialization + client-relationship + content surfaces of the industry. |
| `operational/{appointment,approvals,calendar,documents,file,legal,ledger,notes,operational-file,participants,task,transaction-record}` | `operational` | Operational execution + traceable records (incl. cross-industry execution entities: `appointment`, `task`, `legal`, `calendar`, `file`). |

### Frontend — invesnetwork-platform (REAL)
| Surface | Supradomain | Why |
|---------|-------------|-----|
| `modules/product-catalog*` | `modules` | Functional page for the product catalog. |
| `modules/stock*` | `modules` | Functional pages for warehouses/stock. |
| `core/` singletons | `core` | App-level config/auth. |
| `shared/api-sdk` | `shared/api-sdk` | Generated client. |
| `shared/design/*` | `shared/design` | Design system. |

## 4. Change rule

Adding/renaming/reorganizing a module or page MUST first resolve its supradomain with the decision
rule above, then update this file + the instance-pool + re-run the deterministic gates of every
referencing feature/how-to. A module moved to a new supradomain keeps its module name unless the
rename is semantically required (e.g. `catalog` → `product-catalog`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
