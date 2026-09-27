---
file: orchestrate-connect-page-to-backend.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CONNECT_PAGE_TO_BACKEND
summary: Produce the full front↔back wiring for ONE page: data service (sole api-sdk contact) →
category: orchestrate-connect-page-to-backend
scope: the orchestrate-connect-page-to-backend specification
---

# Orchestrator — Connect Page to Backend (wire an OMA page to akuri-back end-to-end — Phase B)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce the full front↔back wiring for ONE page: data service (sole api-sdk contact) →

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

WRITE INFO: > File: 03-project-specs/frontend/angular/04-state-and-api-sdk/orchestrators/orchestrate-connect-page-to-backend/orchestrate-connect-page-to-backend.md
> Kind: orchestrator · Target: connect an EXISTING OMA page in A3 to akuri-back through the
> generated api-sdk — PRIMARY LOAD on init, SECONDARY LOADS, and WRITE (create) from the UI.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).
> Relation: PHASE-B engineering of the page's backend connection. Runs AFTER the page skeleton
> exists (orchestrate-create-page / how-to-create-page) and the api-sdk is generated.

## purpose
Produce the full front↔back wiring for ONE page: data service (sole api-sdk contact) →
state service (lifecycle) → sections that render data and send writes. This is the proof the
page lives against real akuri-back (api-sdk) with the state pattern frozen by rules.

## use cases (what this orchestrator assembles — CRUD + lifecycle)
| Use case | Kind | Data method | State method | Built by |
|----------|------|-------------|--------------|----------|
| Read all | LOAD (primary) | `data.list` | `loadItems()` on init | how-to-connect-data-service + how-to-connect-state-service |
| Read one | LOAD (secondary) | `data.getById` | `loadDetail(id)` | how-to-connect-data-service + how-to-connect-state-service |
| Refresh | LOAD | `data.list` | `loadItems()` (re-run) | how-to-connect-state-service |
| Create | WRITE | `data.create` | `submitCreate(payload)` | how-to-connect-data-service + how-to-connect-state-service + how-to-post-to-backend |
| Update | WRITE | `data.update` | `submitUpdate(id, payload)` | how-to-connect-data-service + how-to-connect-state-service + how-to-post-to-backend |
| Delete | WRITE | `data.delete` | `submitDelete(id)` | how-to-connect-data-service + how-to-connect-state-service + how-to-post-to-backend |

The orchestrator assembles the FULL CRUD set unless the program narrows it (YAGNI: only the use
cases with a real consumer are built).

## preconditions (conditions of entry — ALL must hold, verified by deterministic/check.py at run time, or this does NOT run)
1. **Instance present** — the target instance bootstrapped + laid out + tailwind-4. — MUST
2. **Page skeleton present** — `src/<app>/modules/<page>/` with orchestrator + integrator +
   sections + business/{data,state,models} (orchestrate-create-page). — MUST
3. **Api-SDK generated** — the controller service + DTOs the page needs exist in the generated
   client (how-to-populate-api-sdk + api-sdk-freshness). — MUST
4. **Backend contract** — the operations (list / get-by-id / create) exist in the OpenAPI
   contract; akuri-back running for the real path. — MUST
5. **Write section agreed** — the dumb section that renders the create form/action is named. — MUST

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To / action | Gate that must pass | Bundled rules |
|---|------|-----------------|--------------------|---------------|
| 1 | Verify instance + page + sdk | `deterministic/check.py` (doc + instance/page/sdk probe) | instance + page + api-sdk present | api-sdk-only-contact, api-sdk-freshness |
| 2 | Connect DATA service | `how-to-connect-data-service --page <p> --controller <C> --list <L> --get <G> --create <K> --update <U> --delete <D>` | data service imports sdk, CRUD set as separate load/write methods, isMock | api-sdk-only-contact, api-sdk-load-post-pattern |
| 3 | Connect STATE service | `how-to-connect-state-service --page <p>` | state consumes data only, primary load on init, submit paths (create/update/delete) | api-sdk-state-pattern, api-sdk-load-post-pattern |
| 4 | Wire WRITE from UI | `how-to-post-to-backend --page <p> --section <form>` | section calls state submit (create/update/delete), no sdk in sections | api-sdk-state-pattern, api-sdk-load-post-pattern |
| 5 | Build + boot verify | `npm run build` then a boot probe hitting the page route | build exit 0 + page answers | behavior (boot gate) |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**.

## builder rule
Never patch a non-conforming page piecemeal. A failing step → fix the cause and re-run the whole
orchestrator (each step re-verifies its gate).

## how-tos it may invoke
- `how-tos/how-to-connect-data-service` (data step)
- `how-tos/how-to-connect-state-service` (state step)
- `how-tos/how-to-post-to-backend` (write step)

## socratic-negotiation (golden rule — abort on invalid/missing input)
Before assembling anything this orchestrator ASKS (accepts ONLY valid options, else ABORT exit 1):
- instance name (input, REQUIRED — the program declares which instance; the system never guesses).
- page name (input, REQUIRED — kebab-case, the existing OMA page).
- api-sdk controller + CRUD operations (input, REQUIRED — e.g. controller `AppointmentsService`,
  crud-ops `List,GetById,Create,Update,Delete`; they MUST exist in the generated api-sdk, else
  ABORT with `OPERATION-MISSING`).
- write section name (input, REQUIRED — the dumb section that renders the create form/action).
- use cases to build (input, REQUIRED — the program narrows the CRUD set to what has a real
  consumer; the full set is NOT assumed. Default: none — the system never guesses which use cases
  a page needs).
After gathering, the sufficiency test is
`deterministic/check.py --gather <instance> <page> <controller> <crud-ops> <section>` →
exit 0 only if all valid.

## deterministic gate
- run `deterministic/check.py <orchestrator.md>` — exit 0 PASS / 1 FAIL (doc conformance).
- run `deterministic/check.py <orchestrator.md> --check-doc` — pure-doc conformance, no probes.
- When invoked to build, check.py ALSO verifies instance + page skeleton + api-sdk present
  (structure probe), plus validates the gathered inputs (Socratic sufficiency test). A checker
  that is silent when conditions are missing is NON-CONFORMANT and fails.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
