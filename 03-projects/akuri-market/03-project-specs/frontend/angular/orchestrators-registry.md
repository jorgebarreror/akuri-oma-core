---
file: orchestrators-registry.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATORS_REGISTRY
summary: Orders by chapter (verticality): `01-bootstrap → 02-design-system → 03-app-elements → 04-state-and-api-sdk → 05-solution-templates → 06-fake-data · 07-fab`.
category: angular
scope: the angular specification
---

# Orchestrators — barrel

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Orders by chapter (verticality): `01-bootstrap → 02-design-system → 03-app-elements → 04-state-and-api-sdk → 05-solution-templates → 06-fake-data · 07-fab`.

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

WRITE INFO: > Register every orchestrator here: one row per orchestrator. Each orchestrator lives in its own
> folder with its tri-elic: `.md` (the plan) + `probabilistic/propose.md` (AI proposer) +
> `deterministic/check.py` (deterministic gate). An orchestrator verifies its preconditions,
> invokes its how-tos in canonical order, and bundles the governing rules per step.

> Two-phase model (skeleton-vs-population rule): **Phase A** (architecture/orchestrate-create-angular-instance)
> scaffolds the instance + element skeletons; **Phase B** (engineering, element-specific orchestrators)
> build/adjust each element (design-system element, layout, page).

Orders by chapter (verticality): `01-bootstrap → 02-design-system → 03-app-elements → 04-state-and-api-sdk → 05-solution-templates → 06-fake-data · 07-fab`.

| Orchestrator | Chapter | Produces | Invokes (in order) | Bundles rules | Gate |
|--------------|---------|----------|--------------------|---------------|------|
| `01-bootstrap/orchestrators/orchestrate-create-angular-instance/` | 01 | a NEW working Angular workspace `akuri-front` in A3 (bootstrap: CLI-verified, `ng new`, canonical layout core/modules/shared under `src/app/`, design-system + tailwind-4 + css SKELETONS, showcase SKELETON, orval api-sdk config SKELETON, build+boot) | verify CLI → `how-to-init-angular-workspace` → `how-to-layout-angular-instance` → `how-to-configure-tailwind-4` → `how-to-ds-create` → `how-to-create-showcase` → `how-to-create-api-sdk` → build+boot verify → record instance in 02-instance-pool | canonical-files, source-layout, styling-css-tailwind, design-system-consumption, api-sdk-only-contact, skeleton-vs-population | `deterministic/check.py` — **probes for an Angular CLI at invocation** (CLI-MISSING exits 1); `--check-doc` for pure-doc audit; `--gather <name> <style> <url>` for the Socratic sufficiency test |
| `01-bootstrap/orchestrators/orchestrate-create-layout/` | 01 | build/adjust a canonical layout folder in A3 (add/remove under core/modules/shared, aliases consistent, build green) | verify instance → `how-to-adjust-layout --add\|--remove <relpath>` → build+boot verify | source-layout | `deterministic/check.py` — doc conformance; `--gather <instance> <action> <relpath>` + `--probe <instance>` (bootstrapped + laid out) |
| `02-design-system/orchestrators/orchestrate-create-design-system-element/` | 02 | build/adjust ONE design-system element in A3 (a token, component, layout primitive, or fonts; Phase-B engineering of the design-system element) | verify instance + skeleton → `how-to-ds-token` (token, optional) → `how-to-ds-component` (component, optional) → `how-to-ds-layout` (layout primitive, optional) → `how-to-ds-populate` (fonts) → build+boot verify | ds-tokens-only, ds-tokens-domain-files, ds-tokens-universal, ds-layout-modular, styling-css-tailwind, design-system-consumption, source-layout | `deterministic/check.py` — doc conformance; `--gather <instance> <scope> <name> [<domain\|kind>]` + `--probe <instance>` (instance + design skeleton) |
| `03-app-elements/orchestrators/orchestrate-create-page/` | 03 | a FUNCTIONAL page in A3 (from page skeleton to a page calling akuri-back via api-sdk and rendering with design-system + Tailwind) | verify instance + deps → `how-to-create-page` (skeleton, if absent) → `how-to-populate-page` (functional engineering) → build+boot probe hitting the page route | api-sdk-only-contact, design-system-consumption, source-layout | `deterministic/check.py` — doc conformance; `--gather <instance> <page> <url>` + `--probe <instance>` (instance + api-sdk + design-system) |
| `04-state-and-api-sdk/orchestrators/orchestrate-connect-page-to-backend/` | 04 | wire ONE OMA page to akuri-back end-to-end (data → state → post), assembling the CRUD + lifecycle use cases | verify instance + skeleton → data → state → post → build+boot verify | api-sdk-only-contact, api-sdk-state-pattern, api-sdk-load-post-pattern, bff-only-egress | `deterministic/check.py` — doc conformance; `--gather <instance> <page>` + `--probe <instance>` (instance + api-sdk) |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
