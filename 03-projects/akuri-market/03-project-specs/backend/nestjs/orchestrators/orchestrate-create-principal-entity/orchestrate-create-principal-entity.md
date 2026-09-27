---
file: orchestrate-create-principal-entity.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_PRINCIPAL_ENTITY
summary: Build a complete principal entity UNIFORMLY and PROGRESSIVELY, without the waste of everything-
category: orchestrate-create-principal-entity
scope: the orchestrate-create-principal-entity specification
---

# Orchestrator — Create Principal Entity (master-detail aware)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Build a complete principal entity UNIFORMLY and PROGRESSIVELY, without the waste of everything-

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/orchestrators/orchestrate-create-principal-entity/orchestrate-create-principal-entity.md
> Kind: orchestrator · Target: build a complete principal entity (module → entity → 2 use-case sets
> → domain-errors → ports/adapters → controller/swagger → tests → doc), one entity at a time.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).
> MASTER-DETAIL: a principal entity with a detail (e.g. invoice + invoice-item) builds BOTH
> entities and their nested CRUD through the same orchestrator (--detail <Detail>).

## purpose
Build a complete principal entity UNIFORMLY and PROGRESSIVELY, without the waste of everything-
at-once: one entity at a time, each step a verifiable, rule-bundled how-to. The orchestrator is a
SEQUENTIAL LIST OF STEPS (it does NOT construct itself); each step invokes a how-to (the
constructor) and its deterministic gate.

## Socratic negotiation (conditions of entry are ASKED, not assumed)
The orchestrator is a Socratic agent. Before building it solicits, and accepts ONLY valid options:
- **`--instance`** — one of the real bootable instances (`akuri-back`, `akuri-market-backend`) → resolves to a real A3 path with `src/main.ts`. Invalid → ABORT.
- **`--supradomain`** — one of the 9. Invalid → ABORT.
- **`--module-name`** — kebab-case, new (unique instance-wide). Invalid → ABORT.
- **`--entity`** — the principal entity name (kebab/Pascal). — REQUIRED.
- **`--detail`** — OPTIONAL detail entity name (for MASTER-DETAIL, e.g. `invoice-item`). If given, both entities are built and the detail CRUD is nested.
- **`--detail-fk`** — the foreign-key field on the detail pointing to the master (e.g. `invoiceId`). Required only when `--detail` is given.
- **`--status-record`** — `independent` (default) | `inherited`. Master-detail only: the detail's recordStatus axis ownership. `inherited` = sync from master, no own lifecycle methods.
- **`--status-workflow`** — `independent` (default) | `inherited`. Master-detail only: the detail's workflowStatus axis ownership. `inherited` = mirror of master, no own `canX()/x()` transitions.
- Sufficiency: run `deterministic/check.py` with those flags; exit 0 → proceed, else ABORT.

## preconditions (conditions of entry — ALL must hold, verified at run time, or this does NOT run)
1. Instance verified (`--instance` → real bootable A3 path). — MUST
2. Engine/DB present (Data Connect / persistence defined in the tech-stack) so the entity mirrors it. — MUST
3. `--module-name` kebab + new; `--entity` declared; `--supradomain` valid. — MUST
4. If `--detail`: `--detail` + `--detail-fk` both present. — MUST
5. If `--detail`: `--status-record` / `--status-workflow` are each `independent` | `inherited`
   (default `independent`); the mode is a MODEL decision and was approved in the feature/architecture. — MUST
6. No previous entity of that name in the module. — MUST

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To (constructor) | Gate that must pass | Bundled rules |
|---|------|----------------------|--------------------|---------------|
| 1 | Module scaffold | `how-tos/how-to-create-module` → `deterministic/build.py` | structure + `--verify` (full skeleton) | canonical-files, module-structure, naming |
| 2 | Entity (master) | `how-tos/how-to-create-entity` → `build.py --entity <Entity>` | domain-pure + dual-status (structure) | domain-pure, dual-status |
| 3 | Entity (detail, optional) | `how-tos/how-to-create-entity` → `build.py --entity <Detail> --detail-fk <fk> [--status-record <mode> --status-workflow <mode>]` | detail has foreign-key to master; status axes match the declared ownership mode | master-detail-crud, domain-pure |
| 4 | Workflow-status enums | (created by build.py; extend per feature) | enum present (DRAFT/IN_PROGRESS/...) | dual-status |
| 5 | CRUD use-case set | `how-tos/how-to-create-use-cases` → `build-crud.py --entity` (+ `--detail`) | structure: 5 core files + connection | crud-workflow-sets, cross-module |
| 6 | Workflow use-case set | `how-tos/how-to-create-use-cases` → `build-workflow.py` | structure: 5 lifecycle + extend BaseLifecycleUseCase | crud-workflow-sets, cross-module |
| 7 | Domain errors | `how-tos/how-to-create-domain-errors` → `build.py --entity` (+ `--detail`) | extend shared bases, bilingual catalog | domain-errors, bilingual-swagger |
| 8 | Ports + adapters | `how-tos/how-to-create-ports-adapters` | connection: port→adapter, Symbol token | cross-module, zero-entities |
| 9 | Controller + swagger | `how-tos/how-to-create-endpoint` → `build.py --entity` (+ `--detail`) | thin, PATCH-only, bilingual swagger | zero-entities, no-put, bilingual-swagger, master-detail-crud |
| 10 | Unit tests (both sets) | `how-tos/how-to-create-test` → `build.py --entity` (+ `--detail`) | behavior-gate: tests pass | (behavior gate) |
| 11 | Wire module | register use-cases + controller + port/adapter in `<module>.module.ts` | connection-checker (no dangling) | cross-module, zero-entities |
| 12 | Build + boot verify | `nest build` RC=0 + boot probe (endpoint responds) | behavior (build/boot gate) | canonical-files |
| 13 | Document module | `how-tos/how-to-document-module` (bilingual en/es) | arch+eng+func all pass | bilingual-swagger, dual-status |
| 14 | Record in instance-pool | register module + entity in `02-instance-pool/<instance>.md` | instance recorded | instance-pool |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**.
For a principal entity, build+boot + a passing test suite IS the functionality gate.

## MASTER-DETAIL handling (the invoice case)
When `--detail` is given (e.g. `invoice` + `invoice-item`):
- The master `Invoice` and the detail `InvoiceItem` are separate entity files/classes; the detail
  carries `invoiceId` (foreign-key). (— first-class per rule master-detail-crud)
- Both get their OWN core + lifecycle use-case sets (`core/invoice/` + `core/invoice-item/`, etc.).
- Every detail operation validates the master EXISTS first (throws `InvoiceNotFoundError`).
- Detail endpoints are NESTED (`POST /invoices/:id/items`, ...), never a standalone resource.
- The workflow-status enum for the detail is its own (e.g. `InvoiceItemWorkflowStatus`).
- **status-ownership**: the MASTER always owns both axes fully. The DETAIL's axes follow the
  approved `--status-record` / `--status-workflow` mode:
  - `independent` → the detail entity gets its own transitions/lifecycle (full dual-status).
  - `inherited` → the detail entity keeps its status column but declares NO own
    workflow-transitions and/or NO own lifecycle methods (it synchronizes from the master);
    the detail use-cases read/apply the master's status, never transition on their own.
  Combined modes (e.g. `record-inherited + workflow-independent`) are valid per rule
  `master-detail-crud` status-ownership.

## builder rule
Never patch a non-conforming artifact piecemeal. A failing step → fix the cause via the how-to's
deterministic builder (re-run it — it is idempotent) and re-run the step's gate. If an audited
step produces a non-compliant artifact, build the NEW correct version (audit strategy), then
re-run. Do not assume an input; the Socratic negotiation gathers it.

## how-tos it invokes (each a constructor)
`how-to-create-module`, `how-to-create-entity`, `how-to-create-use-cases`,
`how-to-create-domain-errors`, `how-to-create-ports-adapters`, `how-to-create-endpoint`,
`how-to-create-test`, `how-to-document-module`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
