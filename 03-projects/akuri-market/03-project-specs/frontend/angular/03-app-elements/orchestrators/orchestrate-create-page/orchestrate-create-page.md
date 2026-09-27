---
file: orchestrate-create-page.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_PAGE
summary: Produce a complete functional page: skeleton (if absent) → api-sdk + design-system usage → route
category: orchestrate-create-page
scope: the orchestrate-create-page specification
---

# Orchestrator — Create Page (build a functional page end-to-end — Phase B)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a complete functional page: skeleton (if absent) → api-sdk + design-system usage → route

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

WRITE INFO: > File: 03-project-specs/frontend/angular/03-app-elements/orchestrators/orchestrate-create-page/orchestrate-create-page.md
> Kind: orchestrator · Target: build a FUNCTIONAL page in A3 `akuri-front` — from page skeleton to
> a page that calls akuri-back through the api-sdk and renders with the design-system + Tailwind.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology.
> Relation: PHASE-B engineering of the page element. Runs AFTER the instance is bootstrapped
> (how-to-create-page skeleton + api-sdk + design-system populated.

## purpose
Produce a complete functional page: skeleton (if absent) → api-sdk + design-system usage → route
wiring → build+boot probe. It is the proof the akuri-front mechanism (api-sdk + design-system +
tailwind) works against the real akuri-back sandbox.

## preconditions (conditions of entry — ALL must hold, verified by deterministic/check.py at run time, or this does NOT run)
1. **Instance present** — `akuri-front` bootstrapped + laid out + tailwind-4 configured. — MUST
2. **Api-SDK generated** — `src/shared/api-sdk/generated/` populated (how-to-populate-api-sdk). — MUST
3. **Design-system populated** — `tokens/index.css` real + `components/index.ts` populated
   (how-to-ds-populate). — MUST
4. **Backend reachable** — akuri-back running (the page calls it at runtime). — MUST
5. **Page name agreed** — kebab-case, not already functional under `src/modules/`. — MUST

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To / action | Gate that must pass | Bundled rules |
|---|------|-----------------|--------------------|---------------|
| 1 | Verify instance + deps | `deterministic/check.py` (form + instance/sdk/design probe) | instance + api-sdk + design-system present | source-layout |
| 2 | Page skeleton (if absent) | `how-to-create-page --page <name>` | skeleton + route wired | source-layout |
| 3 | Functional page | `how-to-populate-page --page <name>` | api-sdk import + akuri-back call + design render | api-sdk-only-contact, design-system-consumption |
| 4 | Build + boot verify | `npm run build` then a boot probe hitting the page route | build exit 0 + page route answers | behavior (boot gate) |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**.

## builder rule
Never patch a non-conforming page piecemeal. A failing step → fix the cause and re-run the whole
orchestrator (each step re-verifies its gate.

## how-tos it may invoke
- `how-tos/how-to-create-page` (skeleton, if absent)
- `how-tos/how-to-populate-page` (functional engineering)

## socratic-negotiation (golden rule — abort on invalid/missing input)
Before assembling anything this orchestrator ASKS (accepts ONLY valid options, else ABORT exit 1):
- instance name (input, REQUIRED — the program declares which instance; the system never guesses).
- page name (valid: kebab-case, NOT already functional under src/modules/).
- backend url (input, REQUIRED — a reachable http(s) URL; the program declares it each time;
  unreachable → ABORT with `BACKEND-UNREACHABLE`). After gathering, the sufficiency test is
  `deterministic/check.py --gather <instance> <page> <url>` → exit 0 only if all valid.

## deterministic gate
- run `deterministic/check.py <orchestrator.md>` — exit 0 PASS / 1 FAIL (doc conformance).
- run `deterministic/check.py <orchestrator.md> --check-doc` — pure-doc conformance, no probes.
- When invoked to build, check.py ALSO verifies instance + api-sdk + design-system present
  (structure probe), plus validates the gathered inputs (Socratic sufficiency test). A checker
  that is silent when conditions are missing is NON-CONFORMANT and fails.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
