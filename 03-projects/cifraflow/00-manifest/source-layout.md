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

| Root | Place here (WHAT) | Examples (cifraflow-backend) | Do NOT place here |
|------|--------------------|------------------------------|-------------------|
| `src/core/` | **Inherent system functionality** — the process/instance needs it to exist regardless of which business runs: dataconnect (wrappers + admin SDK), dataconnect-generated, firebase, errors, filters, guards, outbox-engine, seed, system-init, version, workflow-engine. No business entities, no business use-cases. | `core/{dataconnect, dataconnect-generated, errors, filters, firebase, guards, outbox-engine, seed, system-init, version, workflow-engine}` | Business modules, master data, transactional flows. |
| `src/modules/` | **Business capability** — every module, grouped by supradomain (see `00-manifest/supradomains.md`): hexagonal slices (entity → use-cases → port → adapter → controller). | `modules/{core-services, business-domains, monetization, support-services, system, legacy}` | System bootstrap, shared plumbing. |
| `src/shared/` | **Cross-cutting reusable machinery** that modules depend on, with no business logic: contracts (enums, ports, events, errors), decorators, shared.module.ts, version. | `shared/{contracts, decorators, shared.module.ts, version}` | Business entities, domain errors of a module, module controllers. |

### Rules (backend)
- `core` and `shared` hold NO business logic and NO business entities. A module's domain must not
  leak into them. — MUST
- `modules` may depend on `core` and `shared`; `core`/`shared` MUST NOT depend on `modules`
  (no upward dependency). — MUST
- Business modules NEVER depend on each other directly — cross-module contact only via declared
  ports (Symbols in `shared/contracts/ports` or `domain/ports` of the owning module). — MUST
- A module is a self-contained hexagonal slice: `domain/{entities,enums,errors,events,ports,types}`
  + `application/{use-cases,listeners}` + `infrastructure/{http,repositories,adapters}`. — MUST
- The bootstrap orchestrator scaffolds the three roots; a new artifact is added with the decision
  rule above, never ad-hoc. — MUST

### Decision rule (backend) — ask in order, first match wins
1. Does the process/instance need it to exist **independent of any business** (health, version,
   dataconnect wrapper, firebase, workflow engine, outbox)? → `core/`.
2. Is it reusable machinery **without business logic** that modules consume (shared contracts,
   enums, ports, errors, decorators)? → `shared/`.
3. Is it a **business capability** (domain/feature slice)? → `modules/<supradomain>/<name>/`.

## 2. Frontend (Angular standalone workspace)

> NOTE: in Angular the app-shell roots live under `src/app/` (`src/app/{core,modules,shared}`),
> not `src/{core,modules,shared}`. `src/` holds only `main.ts`, `index.html`, `styles.css`.

| Root | Place here (WHAT) | Example (cifraflow-platform) | Do NOT place here |
|------|--------------------|-------------------------------|-------------------|
| `src/app/core/` | **App-level singletons** the app shell needs regardless of pages: config, http interceptor, auth/guard, api base URL. | `projects/cifraflow-*/src/app/core/` | Feature pages, design system. |
| `src/app/modules/` | **Feature pages** — one folder per functional page (lazy route); talks to backend ONLY through the api-sdk (orval-generated from the backend OpenAPI). | `projects/cifraflow-*/src/app/modules/` | Singletons, design system. |
| `src/app/shared/api-sdk/` | **The ONLY backend contact**: orval-generated typed client from the backend OpenAPI. | `projects/cifraflow-shared/` (shared lib consuming the api-sdk) | Anything hand-written under a different client. |
| `src/app/shared/design/` | **Design system**: tokens, global css, theme, reusable components (primeng/lucide/tailwind). | `projects/cifraflow-shared/` | Feature logic, api clients. |
| `src/app/shared/layouts/` | **Shared page shells** — app layouts composing header + aside/nav + `<router-outlet>` that wrap lazy page groups. | `projects/cifraflow-shared/layouts/` | Page-specific logic, sections of a single page. |

> CifraFlow's Angular workspace is **multi-project**: each product surface is a project
> (`cifraflow-admin`, `cifraflow-user`, `cifraflow-play`, `cifraflow-marketing`,
> `cifraflow-elearning`) plus the shared library `cifraflow-shared`. Each project obeys the
> canonical roots above.

### Rules (frontend)
- Pages talk to the backend ONLY through the api-sdk. — MUST
- Each project is an independent deployable surface; shared code lives in `cifraflow-shared`. — MUST
- Design-system components live in the shared library, never duplicated per project. — MUST

## 3. External content apps (game/lesson — author-built)

> The platform does NOT constrain content technology. External content apps register in the
> catalog and authenticate against the platform; their source layout is owned by the author.
> The reference implementation (the deployed prototype) is a Vite + React app.

| Artifact | Where it lives | Relation to the platform |
|----------|----------------|--------------------------|
| Game/lesson app | `GAMES/<content>/` (author infra) | Authenticates (token) and transmits scores via the platform contract — see `03-contrato-api.md`. |
| Registered metadata | platform catalog (`gaming-core`) | URLs dev/stage/prod, covers/videos, version, rate, theme/level, dates, state. |

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
