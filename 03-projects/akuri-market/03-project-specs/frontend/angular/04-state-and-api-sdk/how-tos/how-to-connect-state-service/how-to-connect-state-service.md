---
file: how-to-connect-state-service.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_CONNECT_STATE_SERVICE
summary: Produce a state service that owns the page lifecycle deterministically: primary load on init
---

# How-To — Connect State Service (engineering: the page lifecycle)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a state service that owns the page lifecycle deterministically: primary load on init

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/how-tos/how-to-connect-state-service/how-to-connect-state-service.md
> Constructs: the `business/state/<name>.state.service.ts` of a page — the orchestrator of the
> page lifecycle. It consumes ONLY the page data service, exposes the lifecycle signals
> (data / loading / error / submitting / outcome), triggers the PRIMARY LOAD on init, and exposes
> the LIFECYCLE use-case set: secondary load, refresh, and the write submit paths
> (create / update / delete). PHASE B ONLY (engineering), on an existing OMA skeleton.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step that wires the page to the backend (state side). Runs AFTER
> `how-to-connect-data-service`.

## purpose
Produce a state service that owns the page lifecycle deterministically: primary load on init
(constructor/effect), secondary loads on action/parameter change, refresh, and a submit path for
each write use case — all consuming the data service, never the api-sdk (api-sdk-state-pattern).
Sections read the state signals and render; they never call the backend.

## use cases (what the page lifecycle supports)
| Use case | Kind | State method | Data-service call | Signals touched |
|----------|------|--------------|-------------------|-----------------|
| Primary load (read-all) | LOAD | `loadItems()` on init | `data.list` | loading → items/error |
| Secondary load (read-one) | LOAD | `loadDetail(id)` | `data.getById` | loading → detail/error |
| Refresh | LOAD | `loadItems()` again | `data.list` | loading → items/error |
| Create | WRITE | `submitCreate(payload)` | `data.create` | submitting → submitted/error → refresh |
| Update | WRITE | `submitUpdate(id, payload)` | `data.update` | submitting → submitted/error → refresh |
| Delete | WRITE | `submitDelete(id)` | `data.delete` | submitting → submitted/error → refresh |

The LOAD use cases share ONE transition (loading → data/error); the WRITE use cases share ONE
submit shape (submitting → outcome → refresh). Sections render the signals; they never call
these state methods with the api-sdk (dumb sections).

## architecture (what to build — the engineering)
```
src/modules/<name>/business/state/<name>.state.service.ts
  @Injectable()
  export class <Name>StateService {
    private readonly data = inject(<Name>DataService);
    // lifecycle signals (readonly)
    readonly items = signal<Item[]>([]);        // data state (read-all)
    readonly detail = signal<Item | null>(null); // data state (read-one)
    readonly loading = signal(false);            // load transition
    readonly error   = signal<string | null>(null);
    readonly submitting = signal(false);         // write transition
    readonly submitted = signal(false);          // write outcome
    constructor() { this.loadItems(); }          // PRIMARY LOAD on init
    loadItems(): void { loading → data.list → items/error }
    loadDetail(id): void { loading → data.getById → detail/error }
    submitCreate(payload): void { submitting → data.create → submitted + refresh }
    submitUpdate(id, payload): void { submitting → data.update → submitted + refresh }
    submitDelete(id): void { submitting → data.delete → submitted + refresh }
  }
```

## engineering (how it connects — at this level)
- The state service imports ONLY the page data service (+ page models). It MUST NOT import the
  api-sdk, MUST NOT inject api-sdk services, MUST NOT construct Observables itself
  (api-sdk-state-pattern). — MUST
- PRIMARY LOAD: a constructor call or an `effect()` on a page-level signal starts the initial
  load; loading=true → data call → data/error + loading=false (api-sdk-load-post-pattern). — MUST
- SECONDARY LOAD + refresh: the SAME transition is reused (loading → call → data/error) for
  parameter or user-triggered reloads. — MUST
- Each WRITE use case (create/update/delete) has its OWN submit path: validate → submitting=true
  → data call → success (submitted=true + refresh) or error (mapped + submitting=false). — MUST
- Signals are `readonly` derived (signal(...).asReadonly() or private + readonly public) so
  sections can read but never mutate. — MUST
- Error mapping is a private helper (`mapError`) reusing the api-sdk error shape
  (err.error.message / err.message / status). — MUST
- The state logic is identical for mock and real data; isMock lives in the data service. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` / `--page` known and valid (INPUT DATA decided by the
  orchestrator — a how-to never assumes an instance). — MUST
- The page SKELETON exists (`src/modules/<page>/business/state/` present). — MUST
- The data service is CONNECTED with the CRUD set (how-to-connect-data-service ran: it exposes
  list/getById/create/update/delete). — MUST
- The api-sdk GENERATED client exists. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --page <kebab>`.
   It fills the state service (idempotent, non-destructive).
2. Verify: state imports only the data service, primary load in constructor/effect, loading +
   error + data signals, and the write submit paths (create/update/delete) with submitting/outcome.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + connected data service, never guesses).
- The state service conforms: no api-sdk import, primary load on init, loading/data/error
  signals, and the write submit paths with submitting + outcome (api-sdk-state-pattern,
  api-sdk-load-post-pattern). — MUST
- `npm run build` RC=0.

## how it is invoked (orchestrator role)
This is the STATE step of `orchestrate-connect-page-to-backend` (Phase B); it runs AFTER the
data step and BEFORE the sections render.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
