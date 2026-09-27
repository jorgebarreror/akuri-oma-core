---
file: source-layout.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: SOURCE_LAYOUT
summary: Every implementation layer scoped by the tech-stack has three canonical roots:
category: 00-manifest
scope: the 00-manifest specification
---

# Source Layout — What Goes in core / modules / shared (L2)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Every implementation layer scoped by the tech-stack has three canonical roots:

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

WRITE INFO: > File: 00-manifest/source-layout.md
> Level: L2 (project) · Area: A2 declares · Source of truth for the MEANING of the three canonical
> roots (`core`, `modules`, `shared`) inside a layer's source tree. Reference from the manifest §2.
> Backend and frontend use the SAME folder names but with DIFFERENT semantics (each obeys its own
> architecture). The per-technology mechanical rules (L4) elaborate HOW, never WHAT.

## The question this answers

Every implementation layer scoped by the tech-stack has three canonical roots:

```
<layer>/src/
  core/       # what the SYSTEM needs to run, independent of business
  modules/    # what the BUSINESS is: the domain/feature slices, grouped by supradomain
  shared/     # what is REUSED across modules: cross-cutting contracts and the shared machinery
```

A single artifact belongs in EXACTLY one root. The decision is made by asking *"does the system
need this to exist, or a business capability?"* — not by convenience.

## 1. Backend (NestJS hexagonal)

| Root | Place here (WHAT) | Examples (invesnetwork-backend) | Do NOT place here |
|------|--------------------|----------------------|-------------------|
| `src/core/` | **Inherent system functionality** — the process/instance needs it to exist regardless of which business runs: health/liveness, version, bootstrap plumbing, metrics. No business entities, no business use-cases. | `health` | Business modules, master data, transactional flows. |
| `src/modules/` | **Business capability** — every OMA module, grouped by supradomain (see `00-manifest/supradomains.md`): hexagonal slices (entity → use-cases → port → adapter → controller). | `main/{identity, communications}`, `orchestration/{workflow, automation, rules, scheduler}`, `engines/{idempotency-engine, outbox-engine, …}`, `analytics/{ai, dashboards, …}`, `industry/{property, listing, …}`, `business/{payments, subscription, …}`, `market/{marketing, crm, cms}`, `operational/{documents, approvals, legal, calendar, file, …}` | System bootstrap, shared plumbing. |
| `src/shared/` | **Cross-cutting reusable machinery** that modules depend on, with no business logic: contracts (enums, error bases), common DTOs, filters, config/env, DB client (prisma), utilities. | `shared/contracts/`, `shared/dtos/`, `shared/filters/`, `shared/config/`, `shared/prisma/` | Business entities, domain errors of a module, module controllers. |

### Rules (backend)
- `core` and `shared` hold NO business logic and NO business entities. A module's domain must not
  leak into them. — MUST
- `modules` may depend on `core` and `shared`; `core`/`shared` MUST NOT depend on `modules`
  (no upward dependency). — MUST
- Business modules NEVER depend on each other directly — cross-module contact only via declared
  ports (see `03-project-specs/backend/nestjs/rules/cross-module`). — MUST
- The bootstrap orchestrator scaffolds the three roots; a new artifact is added with the decision
  rule above, never ad-hoc. — MUST

### Decision rule (backend) — ask in order, first match wins
1. Does the process/instance need it to exist **independent of any business** (health, version,
   liveness)? → `core/`.
2. Is it reusable machinery **without business logic** that modules consume (validation, filters,
   DB client, shared contracts)? → `shared/`.
3. Is it a **business capability** (domain/feature slice)? → `modules/<supradomain>/<name>/`.

## 2. Frontend (Angular standalone)

> NOTE: in Angular the app-shell roots live under `src/app/` (`src/app/{core,modules,shared}`),
> not `src/{core,modules,shared}`. `src/` holds only `main.ts`, `index.html`, `styles.css`.

| Root | Place here (WHAT) | Example (invesnetwork-platform) | Do NOT place here |
|------|--------------------|----------------------|-------------------|
| `src/app/core/` | **App-level singletons** the app shell needs regardless of pages: config, http interceptor, auth/guard, api base URL. | `core/` | Feature pages, design system. |
| `src/app/modules/` | **Feature pages** — one folder per functional page (lazy route); talks to backend ONLY through the api-sdk. Also the home of a feature GROUP when a product slice spans pages (e.g. `modules/inventory` = IMS pages + its routes). | `modules/inventory` (dashboard, catalog, warehouses, stock, movements) | Singletons, design system. |
| `src/app/shared/api-sdk/` | **The ONLY backend contact**: orval-generated typed client from the backend OpenAPI. | `shared/api-sdk/` | Anything hand-written under a different client. |
| `src/app/shared/design/` | **Design system**: tokens, global css, theme, reusable components, showcase. | `shared/design/{design-system, fonts, components, showcase}` | Feature logic, api clients. |
| `src/app/shared/layouts/` | **Shared page shells** — app layouts composing header + aside/nav + `<router-outlet>` that wrap lazy page groups (deployable for ANY page; pages reference NO layout). | `shared/layouts/inventory-shell` | Page-specific logic, sections of a single page. |

### Rules (frontend)
- A page lives under `src/app/modules/<name>/` — one folder per feature, no loose files outside the CLI
  shell. — MUST
- Pages access the backend ONLY through `shared/api-sdk` (no raw HttpClient in pages). — MUST
- `core`, `api-sdk`, `design` and `layouts` MUST NOT depend on `modules` (no upward dependency). — MUST
- `shared/layouts` and `shared/design` MUST NOT depend on each other; both may rely on `core` only. — MUST
- The mechanical how (= files, aliases `@core/*`/`@modules/*`/`@shared/*`, moves) is governed by the
  L4 rule `03-project-specs/frontend/angular/workspace-layout/rules/source-layout` and `03-project-specs/frontend/angular/workspace-layout/how-tos/how-to-adjust-layout`; this
  document fixes the WHAT. — MUST
- The mechanical how (= files, aliases `@core/*`/`@modules/*`/`@shared/*`, moves) is governed by the
  L4 rule `03-project-specs/frontend/angular/workspace-layout/rules/source-layout` and `03-project-specs/frontend/angular/workspace-layout/how-tos/how-to-adjust-layout`; this
  document fixes the WHAT. — MUST

## 3. Layer mapping (backend ≠ frontend, same names ≠ same meaning)

| Folder | Backend (NestJS) | Frontend (Angular) |
|--------|------------------|--------------------|
| `core/` | system functionality (health, version) | app singletons (config, auth, interceptor) |
| `modules/` | business slices grouped by business supradomain | feature pages grouped by UI route (module group per product slice) |
| `shared/` | cross-cutting machinery (contracts, prisma, filters) | api-sdk + design system + shared page layouts |

A business capability (e.g. inventory) lives in `modules/` on BOTH layers but with different inner
structure and different neighbors. This is intended.

## 4. Declared placements (current)

### Backend — invesnetwork-backend
| Path | Root | Why |
|------|------|-----|
| `src/core/health/` | core | liveness/health of the instance (moved from `src/modules/health` 2026-09-05 per this rule). |
| `src/modules/main/*` | modules/main | MUST-have platform capabilities (identity, communications). |
| `src/modules/orchestration/*` | modules/orchestration | process orchestration end-to-end (workflow, automation, rules, scheduler). |
| `src/modules/engines/*` | modules/engines | domain-agnostic `@Global()` engines exposed via port tokens (idempotency, outbox, saga, workflow, query). |
| `src/modules/analytics/*` | modules/analytics | optional cross-industry enhancers (AI, analytics, dashboards, reports, …). |
| `src/modules/industry/*` | modules/industry | industry master data + principal entities (real estate). |
| `src/modules/business/*` | modules/business | industry business flows (payments, subscription, …). |
| `src/modules/market/*` | modules/market | commercialization + client-relationship + content surfaces (marketing, crm, cms). |
| `src/modules/operational/*` | modules/operational | operational execution + traceable records + execution substrate (incl. cross-industry execution: appointment, task, legal, calendar, file). |
| `src/shared/{contracts,dtos,filters,config,prisma}` | shared | reusable cross-cutting machinery. |

### Frontend — invesnetwork-platform (declared)
| Path | Root | Why |
|------|------|-----|
| `src/app/core/*` | core | app singletons. |
| `src/app/modules/inventory` | modules | IMS pages (dashboard/catalog/warehouses/stock/movements), lazy under the inventory-shell. |
| `src/app/shared/api-sdk/*` | shared/api-sdk | generated orval client from invesback OpenAPI (populated 2026-09-05). |
| `src/app/shared/design/*` | shared/design | design system (tokens + ds-* components + showcase). |
| `src/app/shared/layouts/*` | shared/layouts | shared page shells (inventory-shell = header + aside + router-outlet). |

## 5. Change rule

Moving an artifact between roots is a placement decision (this doc) + a mechanical adjustment
(backend: bootstrap orchestrator / L4 how-to; frontend: `03-project-specs/frontend/angular/workspace-layout/how-tos/how-to-adjust-layout`). Both must be
recorded (manifest §2 + instance-pool) and every referencing deterministic gate re-run. A template
never moves on its own: it belongs where its governing rule says.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
