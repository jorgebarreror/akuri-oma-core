---
file: vertical.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: VERTICAL
summary: - **`Contenido`** — the catalog entity (metadata only, domain-pure): `tipo` (GAME | LESSON),
category: content-catalog
scope: the content-catalog specification
---

# Feature — Content Catalog: Vertical Trace (the construction guide)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - **`Contenido`** — the catalog entity (metadata only, domain-pure): `tipo` (GAME | LESSON),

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

WRITE INFO: > Folder: 05-features/content-catalog/ · Level: L2 · Companion of `README.md` (same functionalities).
> For each functionality, the bidirectional vertical chain: top-down (functionality → layers)
> and bottom-up (layers → functionality). An element with no row here is an orphan (model bug);
> a functionality with no element per layer is incomplete (vertical gap).

## domain model (shared across the feature — the gates)

- **`Contenido`** — the catalog entity (metadata only, domain-pure): `tipo` (GAME | LESSON),
  tema/nivel, `urls` (dev/stage/prod — author-hosted), carátula/video URLs (author-hosted),
  `version`, `tasa` reference, `recordStatus` (`ACTIVE | INACTIVE | DELETED | ARCHIVED`),
  `workflowStatus` (`draft | pending_review | stage | production`), audit fields.
- **Gate (entry condition)**: content reaches players ONLY in `workflowStatus = production`
  (and `recordStatus = ACTIVE`).
- **Hard limit**: NO resource is stored/served by the platform — only URLs. Table names use the
  `gc_*` prefix (Data Connect schema, kept in Spanish for compatibility).

## top-down (functionality → layer element)

| F | Functionality | Persistence | Backend (module/use-cases) | Endpoints | api-sdk | Frontend (page/section) |
|---|---------------|-------------|----------------------------|-----------|---------|--------------------------|
| F1 | content-registration | `gc_contenido` row (metadata) + `gc_tasa` reference | `gaming-core`: `create-content`, `update-content` use-cases; script `register-prototype-game.ts` | `POST /contents`, `PATCH /contents/:id` | `contentApi.create/update()` (**sdk pending**) | admin page `modules/content-admin/register`. **pending** |
| F2 | catalog-browsing | `gc_contenido` queries (list, get-by-id) | `gaming-core`: query use-cases (contents listing) | `GET /contents`, `GET /contents/:id` | `contentApi.list/get()` (**sdk pending**) | pages `modules/play/catalog`, admin list. **partial** |
| F3 | approval-workflow | `gc_contenido.workflowStatus` transitions + audit | `gaming-core`: `solicitar-revision`, `publicar-stage`, `aprobar-produccion`, `rechazar` | `POST /contents/:id/solicitar-revision`, `POST /admin/contents/:id/publicar-stage`, `POST /admin/contents/:id/aprobar-produccion`, `POST /admin/contents/:id/rechazar` | `contentApi.*()` (**sdk pending**) | admin review queue page. **partial** |
| F4 | versioning | `gc_contenido.version` (+ URL sets dev/stage/prod) | `gaming-core`: `update-content` (bumps version) | `PATCH /contents/:id` | `contentApi.update()` (**sdk pending**) | admin page version field. **declared** |
| F5 | rate-binding | `gc_tasa` reference on content + effective rate at event time | `gaming-core`: `create-conversion-rate` (admin), frozen effective rate in scoring event | `POST /admin/contents/rates` | `rateApi.create()` (**sdk pending**) | admin rates page. **partial** (rate 1:1 stored; multi-rate history pending) |

## bottom-up (layers → functionality)

Every element placed in A3 traces back to exactly one functionality above.

- `cifraflow-backend` (A3) `src/modules/business-domains/gaming-core/` — entity `Contenido`
  (metadata), use-cases `create/update-content`, lifecycle (`suspend/archive/restore/soft-delete/purge`),
  scoring events, conversion rates, rewards; Data Connect repositories `*.dc.repository.ts`
  against `gc_*` tables → F1..F5.
- Data Connect connector `dataconnect/connectors/gaming-core/` (schema `gc_*`, mutations/queries)
  + `dataconnect/main/content-*.gql` → F1..F5.
- Script `scripts/register-prototype-game.ts` (admin SDK, idempotent) — registered the prototype
  content `08193fe4-ffa5-41b8-af3b-c8c63cf03f70` (theme `ciberseguridad`, rate 1:1, workflow
  production) → F1 (proof).
- Frontend admin/play surfaces → F2/F3 declared (api-sdk pending).
- No orphan tables/services declared above the above list.

## cross-module invariants (connections that MUST resolve)

- **no-host-content**: the catalog MUST hold metadata/URLs only — any code path that stores,
  serves or proxies a content resource violates the hard limit (rule `no-host-content`).
- **gate**: content is playable ONLY when `workflowStatus = production` AND `recordStatus = ACTIVE`.
- **rate**: the effective conversion rate is frozen per scoring event; changing a rate must NOT
  rewrite past events (feature `conversion`).
- **theme/level**: content classification references `support-services/catalog` (Topics/Levels)
  via the declared port `TOPIC_REPOSITORY` — never a direct module import.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
