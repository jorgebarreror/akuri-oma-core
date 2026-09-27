---
file: orchestrate-create-design-system-element.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_DESIGN_SYSTEM_ELEMENT
summary: Engineer one concrete design-system element following the design-system philosophy: tokens are
category: orchestrate-create-design-system-element
scope: the orchestrate-create-design-system-element specification
---

# Orchestrator — Create Design-System Element (build/adjust ONE element — Phase B)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Engineer one concrete design-system element following the design-system philosophy: tokens are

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/orchestrators/orchestrate-create-design-system-element/orchestrate-create-design-system-element.md
> Kind: orchestrator · Target: build or adjust ONE design-system element — a token, a component,
> a layout primitive, or fonts — in A3 `akuri-front`, PHASE B (engineering) of the design-system
> element.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).
> Relation: runs AFTER `how-to-ds-create` (the Phase-A skeleton).

## purpose
Engineer one concrete design-system element following the design-system philosophy: tokens are
semantic, organized by domain (never mixed), every surface is contrast-paired, no hardcoded
styling, the system is universal (`ds-` prefix), and the layout builds outside-in. The element
scope is asked Socratically.

## preconditions (conditions of entry — ALL must hold, verified by deterministic/check.py at run time, or this does NOT run)
1. **Instance present** — `akuri-front` is bootstrapped + laid out + tailwind-4 configured. — MUST
2. **Design-system skeleton exists** — `src/shared/design/tokens/index.css` + `components/layout/index.ts` +
   `components/index.ts` present (from how-to-ds-create). — MUST
3. **Element scope agreed** — which element to build/adjust (token / component / layout / fonts
   + name). — MUST
4. **Element name (if component/layout/token)** — valid kebab-case, `ds-` prefix (universal), and
   NOT already present. — MUST
5. **Node + npm available** — verified present. — MUST

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To / action | Gate that must pass | Bundled rules |
|---|------|-----------------|--------------------|---------------|
| 1 | Verify instance + skeleton | `deterministic/check.py` (form + instance/skeleton probe) | instance bootstrapped + design-system skeleton present | source-layout |
| 2 | Token | `how-to-ds-token --domain <d> --name <ds-*> --value <v>` | token added to its domain, no duplicate, semantic name | ds-tokens-only, ds-tokens-domain-files |
| 3 | Component | `how-to-ds-component --component <ds-*>` | component file + `ds-` selector + barrel export | ds-tokens-only, ds-tokens-universal, design-system-consumption |
| 4 | Layout primitive | `how-to-ds-layout --primitive <kind> [--role <r>]` | primitive file + `ds-` selector + barrel export | ds-layout-modular, ds-tokens-only, ds-tokens-universal |
| 5 | Fonts | `how-to-ds-populate` (fonts section) | font-faces.css real | styling-css-tailwind |
| 6 | Build + boot verify | `npm run build` then a boot probe (dev server, showcase route) | build exit 0 + boot probe | behavior (boot gate) |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**.

## builder rule
Never patch a non-conforming element piecemeal. A failing step → fix the cause and re-run the
whole orchestrator (each step re-verifies its gate).

## how-tos it may invoke
- `how-tos/how-to-ds-token` (token engineering — add one token to its domain)
- `how-tos/how-to-ds-component` (single component engineering)
- `how-tos/how-to-ds-layout` (single layout primitive engineering)
- `how-tos/how-to-ds-populate` (fonts engineering)

## socratic-negotiation (golden rule — abort on invalid/missing input)
Before assembling anything this orchestrator ASKS (accepts ONLY valid options, else ABORT exit 1):
- element scope (valid: `token` | `component` | `layout` | `fonts`).
- element name (if scope in token/component/layout): kebab-case, `ds-` prefix, NOT already present.
- token domain (if scope=token): one of the declared domains (brand/status/surfaces/typography/
  effects/layout/forms/components/data-viz/design-mode).
- layout primitive kind (if scope=layout): `layout` | `container` | `row` | `section` | `subsection`;
  + role (`header`|`body`|`footer`|`aside`) when container.
- instance name (valid: `akuri-front`). After gathering, the sufficiency test is
  `deterministic/check.py --gather <instance> <scope> <name> [<domain|kind>]` → exit 0 only if all valid.

## deterministic gate
- run `deterministic/check.py <orchestrator.md>` — exit 0 PASS / 1 FAIL (doc conformance).
- run `deterministic/check.py <orchestrator.md> --check-doc` — pure-doc conformance, no probes.
- When invoked to build, check.py ALSO verifies instance + design-system skeleton present
  (structure probe), plus validates the gathered inputs (Socratic sufficiency test). A checker
  that is silent when conditions are missing is NON-CONFORMANT and fails.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
