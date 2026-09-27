---
file: how-to-connect-data-service.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CONNECT_DATA_SERVICE
summary: Produce a data service that reaches akuri-back exclusively through the generated api-sdk
---

# How-To — Connect Data Service (engineering: the page's sole backend contact)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a data service that reaches akuri-back exclusively through the generated api-sdk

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/how-tos/how-to-connect-data-service/how-to-connect-data-service.md
> Constructs: the `business/data/<name>.data.service.ts` of a page — the page's ONLY backend
> contact. It injects the generated api-sdk services and exposes typed methods for the CRUD
> use-case set: read-all (list / PRIMARY LOAD), read-one (getById / SECONDARY LOAD), create,
> update, delete. PHASE B ONLY (engineering), on an existing OMA skeleton.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step that wires the page to the backend (data side).

## purpose
Produce a data service that reaches akuri-back exclusively through the generated api-sdk
(api-sdk-only-contact), with SEPARATE methods for the CRUD use-case set — list (read-all),
getById (read-one), create, update, delete — never conflating a write inside a load. It keeps
the isMock switch so the showcase can show static data while functional pages call real akuri-back.

## use cases (what a connected page can do — CRUD set)
| Use case | Kind | Data-service method | api-sdk method | Page lifecycle role |
|----------|------|---------------------|----------------|---------------------|
| Read all | READ | `list(params?)` | `<x>ControllerList` | PRIMARY LOAD (page init) |
| Read one | READ | `getById(id)` | `<x>ControllerGetById` | SECONDARY LOAD (detail/param) |
| Create | WRITE | `create(payload)` | `<x>ControllerCreate` | submit path (form) |
| Update | WRITE | `update(id, payload)` | `<x>ControllerUpdate` | submit path (edit) |
| Delete | WRITE | `delete(id)` | `<x>ControllerDelete` | submit path (remove) |

Each READ is a LOAD use case; each WRITE is a SUBMIT use case. The page lifecycle
(how-to-connect-state-service) consumes exactly these five.

## architecture (what to build — the engineering)
```
src/modules/<name>/business/data/<name>.data.service.ts
  @Injectable()
  export class <Name>DataService {
    private readonly <controller> = inject(<Controller>Service);   // from the api-sdk
    private get isMock(): boolean { return this.theme.isMockData(); }
    list(params?): Observable<ListResponse>      // READ-all   → api-sdk controllerList
    getById(id): Observable<ItemResponse>       // READ-one   → api-sdk controllerGetById
    create(payload): Observable<ItemResponse>   // WRITE      → api-sdk controllerCreate
    update(id, payload): Observable<ItemResponse> // WRITE    → api-sdk controllerUpdate
    delete(id): Observable<ItemResponse>        // WRITE      → api-sdk controllerDelete
  }
```
Models/DTOs come from the api-sdk (`model/`); the data service re-exports only the types the
state needs.

## engineering (how it connects — at this level)
- The data service imports ONLY the api-sdk (and page models + the mock data file): NO raw
  `HttpClient`, NO backend URL, NO direct fetch (api-sdk-only-contact). — MUST
- It injects the api-sdk service(s) via `inject(<...>Service)` and calls the generated
  controller methods (e.g. `<x>ControllerList`, `<x>ControllerGetById`, `<x>ControllerCreate`,
  `<x>ControllerUpdate`, `<x>ControllerDelete`). — MUST
- It exposes the FULL CRUD set as SEPARATE methods — one per use case. A write is NEVER folded
  into a load method, and an update/delete is NEVER a load (api-sdk-load-post-pattern). — MUST
- The `isMock` getter (theme-driven) returns static showcase data (delay + `of`) when mock, and
  the real api-sdk Observable otherwise — same method signature either way. — MUST
- Method return types are typed (Observable<T> / async Promise<T>); no `any`. — MUST
- It does NOT expose signals; lifecycle state (loading/error/data) belongs to the state service. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` / `--page` known and valid: the instance, its app-shell
  and the page are INPUT DATA decided by the orchestrator — a how-to never assumes an instance. — MUST
- The page SKELETON exists (`src/modules/<page>/business/data/` present). — MUST
- The api-sdk GENERATED client exists (the controller service + DTOs the page needs are present). — MUST
- The backend operations (list / getById / create / update / delete) exist in the OpenAPI
  contract and were regenerated into the api-sdk (api-sdk-freshness). — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --page <kebab> --controller <controller> --list <op> --get <op> --create <op> --update <op> --delete <op>`.
   It writes the data service (idempotent, non-destructive: fills only an empty shell).
2. Verify: data service imports the api-sdk, injects `<Controller>Service`, exposes the CRUD set
   (list/getById/create/update/delete), and the isMock switch keeps the same signatures.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + api-sdk + page, never guesses).
- The data service conforms: api-sdk-only import, injected controller service, the FULL CRUD
  set as separate load/write methods, isMock switch, typed returns (api-sdk-only-contact,
  api-sdk-load-post-pattern). — MUST
- `npm run build` RC=0.

## how it is invoked (orchestrator role)
This is the DATA step of `orchestrate-connect-page-to-backend` (Phase B); it runs before the
state step so the state service can consume the data service's CRUD set.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
