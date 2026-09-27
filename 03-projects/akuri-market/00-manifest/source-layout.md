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
> Backend and frontend use the SAME folder names but with DIFFERENT semantics.

## The question this answers

Every implementation layer scoped by the tech-stack has three canonical roots:

```
<layer>/src/
  core/       # what the SYSTEM needs to run, independent of business
  modules/    # what the BUSINESS is: the domain/feature slices, grouped by supradomain
  shared/     # what is REUSED across modules: cross-cutting contracts and the shared machinery
```

A single artifact belongs in EXACTLY one root, decided by "does the system need this to exist, or a
business capability?" — not by convenience.

## 1. Backend (NestJS hexagonal)

| Root | Place here (WHAT) | Examples (akuri-back) | Do NOT place here |
|------|--------------------|----------------------|-------------------|
| `src/core/` | **Inherent system functionality** — the process/instance needs it regardless of business: health/liveness, version, bootstrap plumbing, metrics. | `health` | Business modules, master data, transactional flows. |
| `src/modules/` | **Business capability** — every OMA module, grouped by supradomain: hexagonal slices (entity → use-cases → port → adapter → controller). | `business-domains/{product-catalog, pricing}`, `business-operation/{inspection, shopping-proposal, purchase-session, receipt-analysis}`, `business-intelligence/reporting`, `core-services/{iam, household}` | System bootstrap, shared plumbing. |
| `src/shared/` | **Cross-cutting reusable machinery** with no business logic: contracts (enums, error bases), common DTOs, filters, config/env, DB client (prisma), utilities. | `shared/contracts/`, `shared/dtos/`, `shared/filters/`, `shared/config/`, `shared/prisma/` | Business entities, domain errors of a module, module controllers. |

### Rules (backend)
- `core` and `shared` hold NO business logic and NO business entities. — MUST
- `modules` may depend on `core` and `shared`; `core`/`shared` MUST NOT depend on `modules`. — MUST
- Business modules NEVER depend on each other directly — cross-module contact only via declared ports. — MUST
- The bootstrap orchestrator scaffolds the three roots; a new artifact is added with the decision rule. — MUST

### Decision rule (backend) — ask in order, first match wins
1. Does the process/instance need it to exist **independent of any business** (health, version)? → `core/`.
2. Is it reusable machinery **without business logic** (validation, filters, DB client, contracts)? → `shared/`.
3. Is it a **business capability** (domain/feature slice)? → `modules/<supradomain>/<name>/`.

## 2. Frontend (Angular standalone)

> NOTE: in Angular the app-shell roots live under `src/app/` (`src/app/{core,modules,shared}`),
> not `src/{core,modules,shared}`. `src/` holds only `main.ts`, `index.html`, `styles.css`.

| Root | Place here (WHAT) | Example (akuri-front) | Do NOT place here |
|------|--------------------|----------------------|-------------------|
| `src/app/core/` | **App-level singletons**: config, http interceptor, auth/guard, api base URL. | `core/` | Feature pages, design system. |
| `src/app/modules/` | **Feature pages** — one folder per functional page (lazy route); talks to backend ONLY through the api-sdk. | `modules/{dashboard, master-list, inspection, shopping, scanner, analytics, settings}` | Singletons, design system. |
| `src/app/shared/api-sdk/` | **The ONLY backend contact**: orval-generated typed client from the backend OpenAPI. | `shared/api-sdk/` | Anything hand-written under a different client. |
| `src/app/shared/design/` | **Design system**: tokens, global css, theme, reusable components, showcase. | `shared/design/{design-system, fonts, components, showcase}` | Feature logic, api clients. |
| `src/app/shared/layouts/` | **Shared page shells**: app layout composing header + bottom-nav + `<router-outlet>` that wraps lazy page groups. | `shared/layouts/akuri-shell` | Page-specific logic, sections of a single page. |

### Rules (frontend)
- A page lives under `src/app/modules/<name>/` — one folder per feature, no loose files outside the CLI shell. — MUST
- Pages access the backend ONLY through `shared/api-sdk` (no raw HttpClient in pages). — MUST
- `core`, `api-sdk`, `design` and `layouts` MUST NOT depend on `modules` (no upward dependency). — MUST
- `shared/layouts` and `shared/design` MUST NOT depend on each other; both may rely on `core` only. — MUST
- The mechanical how (= files, aliases `@core/*`/`@modules/*`/`@shared/*`, moves) is governed by the
  L4 rule `03-project-specs/frontend/angular/workspace-layout/rules/source-layout` and its how-tos. — MUST

## 3. Layer mapping (backend ≠ frontend, same names ≠ same meaning)

| Folder | Backend (NestJS) | Frontend (Angular) |
|--------|------------------|--------------------|
| `core/` | system functionality (health, version) | app singletons (config, auth, interceptor) |
| `modules/` | business slices grouped by business supradomain | feature pages grouped by UI route |
| `shared/` | cross-cutting machinery (contracts, prisma, filters) | api-sdk + design system + shared page layouts |

## 4. Declared placements (current)

### Backend — akuri-back
| Path | Root | Why |
|------|------|-----|
| `src/core/health/` | core | liveness/health of the instance. |
| `src/modules/business-domains/*` | modules/business-domains | master data + principal entities (product-catalog, pricing). |
| `src/modules/business-operation/*` | modules/business-operation | transactional flows (inspection, shopping-proposal, purchase-session, receipt-analysis). |
| `src/modules/business-intelligence/reporting` | modules/business-intelligence | read-only dashboard/analytics. |
| `src/modules/core-services/{iam, household}` | modules/core-services | auth/identity capabilities. |
| `src/shared/{contracts,dtos,filters,config,prisma}` | shared | reusable cross-cutting machinery. |

### Frontend — akuri-front (declared)
| Path | Root | Why |
|------|------|-----|
| `src/app/core/*` | core | app singletons. |
| `src/app/modules/{dashboard, master-list, inspection, shopping, scanner, analytics, settings}` | modules | feature pages, lazy under the akuri-shell. |
| `src/app/shared/api-sdk/*` | shared/api-sdk | generated orval client from akuri-back OpenAPI. |
| `src/app/shared/design/*` | shared/design | design system (OMA tokens + ds-* components + showcase). |
| `src/app/shared/layouts/*` | shared/layouts | shared page shell (akuri-shell = header + bottom-nav + router-outlet). |

## 5. Change rule
Moving an artifact between roots is a placement decision (this doc) + a mechanical adjustment
(backend: bootstrap orchestrator / L4 how-to; frontend: workspace-layout how-to). Both must be
recorded (manifest §2 + instance-pool) and every referencing deterministic gate re-run.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
