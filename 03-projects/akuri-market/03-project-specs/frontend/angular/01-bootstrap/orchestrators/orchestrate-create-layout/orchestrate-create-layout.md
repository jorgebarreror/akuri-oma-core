---
file: orchestrate-create-layout.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_LAYOUT
summary: Adjust the canonical layout deterministically when a page/feature demands it: add/move/rename a
category: orchestrate-create-layout
scope: the orchestrate-create-layout specification
---

# Orchestrator — Create Layout (build/adjust a canonical layout — Phase B)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Adjust the canonical layout deterministically when a page/feature demands it: add/move/rename a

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/orchestrators/orchestrate-create-layout/orchestrate-create-layout.md
> Kind: orchestrator · Target: build or adjust a folder layout in A3 `akuri-front` — add/rename/
> move a folder under `src/app/core`, `src/app/modules` or `src/app/shared`, keeping aliases and build green.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology.

> Relation: runs when a page/feature needs a new canonical folder (Phase-B engineering of the layout
> element; the Phase-A skeleton comes from `how-to-layout-angular-instance`.



## purpose
Adjust the canonical layout deterministically when a page/feature demands it: add/move/rename a
folder under core/modules/shared (never design/api-sdk — they have their own how-tos), keeping
the tsconfig aliases consistent and the build green. The prefix is `src/app/` (canonical,
source-layout) — aliases `@core/@modules/@shared` resolve into it.

## preconditions (conditions of entry — ALL must hold, verified by deterministic/check.py at run time, or this does NOT run)
1. **Instance present** — `akuri-front` is bootstrapped + laid out. — MUST
2. **Path scope agreed** — which folder to add/remove (under core/modules/shared, kebab-case,
   within scope; NOT shared/design nor shared/api-sdk). — MUST
3. **Node + npm available** — verified present. — MUST

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To / action | Gate that must pass | Bundled rules |
|---|------|-----------------|--------------------|---------------|
| 1 | Verify instance | `deterministic/check.py` (form + instance probe) | instance bootstrapped + laid out | source-layout |
| 2 | Apply adjustment | `how-to-adjust-layout --add <relpath>` (or --remove) | folder present/absent + aliases consistent | source-layout |
| 3 | Build + boot verify | `npm run build` then a boot probe | build exit 0 + boot probe | behavior (boot gate) |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**.

## builder rule
Never patch a non-conforming layout piecemeal. A failing step → fix the cause and re-run the
whole orchestrator (each step re-verifies its gate.



## how-tos it may invoke
- `how-tos/how-to-adjust-layout` (the adjustment builder.



## socratic-negotiation (golden rule — abort on invalid/missing input)
Before assembling anything this orchestrator ASKS (accepts ONLY valid options, else ABORT exit 1):
- instance name (valid: `akuri-front`).
- path (valid: a kebab-case relpath under `core/`, `modules/` or `shared/`; NOT under
  `shared/design` nor `shared/api-sdk`; else → ABORT).
- action (valid: `add` | `remove`). After gathering, the sufficiency test is
  `deterministic/check.py --gather <instance> <action> <relpath>` → exit 0 only if all valid.

## deterministic gate
- run `deterministic/check.py <orchestrator.md>` — exit 0 PASS / 1 FAIL (doc conformance.
.
- run `deterministic/check.py <orchestrator.md> --check-doc` — pure-doc conformance, no probes..
- When invoked to build, check.py ALSO verifies instance bootstrapped + laid out (structure
  probe), plus validates the gathered inputs (Socratic sufficiency test). A checker that is
  silent when conditions are missing is NON-CONFORMANT and fails.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
