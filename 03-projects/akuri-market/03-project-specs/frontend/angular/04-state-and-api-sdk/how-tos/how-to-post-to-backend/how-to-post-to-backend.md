---
file: how-to-post-to-backend.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_POST_TO_BACKEND
summary: Produce the concrete send-data paths: the section calls `state.submitCreate(payload)` /
---

# How-To — Post to Backend (engineering: the front→back write from the UI)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce the concrete send-data paths: the section calls `state.submitCreate(payload)` /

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/how-tos/how-to-post-to-backend/how-to-post-to-backend.md
> Constructs: the front→back WRITE use cases end to end: a dumb section renders the form/action,
> the state service exposes the submit methods (built by how-to-connect-state-service), and the
> data service calls the api-sdk create/update/delete. This how-to wires the SECTION to the
> state submit and defines the WRITE contract (payload → response → refresh) for create, update
> and delete. PHASE B ONLY (engineering).
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step that makes a page SEND data to akuri-back (create/update/delete).

## purpose
Produce the concrete send-data paths: the section calls `state.submitCreate(payload)` /
`state.submitUpdate(id, payload)` / `state.submitDelete(id)` on submit; the state sets submitting,
calls the data service, maps the api-sdk response into the page model, marks outcome, and refreshes
the primary list. The UI never knows the api-sdk — it only reads state signals and calls state
actions (api-sdk-state-pattern).

## use cases (what a connected page can SEND — WRITE set)
| Use case | Trigger | State method | Data-service call | Post-write |
|----------|---------|--------------|-------------------|------------|
| Create | form submit | `submitCreate(payload)` | `data.create` | refresh list |
| Update | edit form submit | `submitUpdate(id, payload)` | `data.update` | refresh list |
| Delete | remove action | `submitDelete(id)` | `data.delete` | refresh list |

Each write use case follows the SAME submit shape: submitting=true → data call → submitted=true
+ refresh (success) or mapped error + submitting=false (failure). Feedback is rendered from
signals only.

## architecture (what to build — the engineering)
```
sections/<name>-<form>.section.ts              # DUMB section: renders the form/action
  <form> (submit)="state.submitCreate(payload())"   # calls the STATE action, never the sdk
  <edit> (submit)="state.submitUpdate(id, payload())"
  <delete> (click)="state.submitDelete(id)"
  reads state.submitting / state.submitted / state.submitError for feedback
business/state/<name>.state.service.ts         # (from how-to-connect-state-service) submit paths
business/data/<name>.data.service.ts           # (from how-to-connect-data-service) create/update/delete
```

## engineering (how it connects — at this level)
- The section that SENDs data MUST call a state-service action (e.g. `submitCreate(payload)`,
  `submitUpdate(id, payload)`, `submitDelete(id)`) — it MUST NOT call the data service, MUST NOT
  import the api-sdk, MUST NOT construct the payload from raw HTTP (api-sdk-state-pattern). — MUST
- The payload is a typed model (from `business/models/` or the api-sdk DTO); the section builds it
  from its own form signals and passes it to the state action. — MUST
- Each state submit path (from how-to-connect-state-service) MUST: set submitting=true, call the
  matching data write (`data.create` / `data.update` / `data.delete`), on next() map the api-sdk
  response into the page model, set submitted=true, and trigger a PRIMARY-LOAD refresh; on error()
  map the message and reset submitting (api-sdk-load-post-pattern). — MUST
- The section MUST render the write feedback from signals only (submitting spinner, submitted
  confirmation, submitError message) — no imperative DOM, no direct response handling. — MUST
- A WRITE uses the api-sdk write method for its use case (create/update/delete); it MUST NOT use
  a load method to write (api-sdk-load-post-pattern). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- `--root` / `--instance` / `--app-root` / `--page` known and valid (INPUT DATA decided by the
  orchestrator — a how-to never assumes an instance). — MUST
- The state service is connected (how-to-connect-state-service: submit paths present). — MUST
- The data service is connected (how-to-connect-data-service: create/update/delete present). — MUST
- The section exists (from the page skeleton / how-to-create-page). — MUST
- The write operations (create/update/delete) exist in the OpenAPI contract and were regenerated
  into the api-sdk. — MUST

## steps
1. Run the deterministic builder:
   `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --page <kebab> --section <form-section>`.
   It verifies the WRITE chain (section → state submit* → data {create,update,delete}) and the
   feedback signals (idempotent, non-destructive).
2. Verify: section calls `state.submit*`, reads `submitting`/`submitted`/`submitError`; no
   api-sdk import in sections.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies state connected + section present, never guesses).
- The write path conforms: section → state action → data write → api-sdk for create/update/delete;
  sections have no sdk import; feedback via signals (api-sdk-state-pattern, api-sdk-load-post-pattern). — MUST
- `npm run build` RC=0.

## how it is invoked (orchestrator role)
This is the WRITE step of `orchestrate-connect-page-to-backend` (Phase B); it runs AFTER the
state step and makes the page able to SEND data (create/update/delete).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
