---
file: nested-containers-and-siblings.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: NESTED_CONTAINERS_AND_SIBLINGS
summary: Screens are built by nesting containers (page → body → sections). Without a fixed
category: page
---

# AI-07 Nested Containers & Siblings — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Screens are built by nesting containers (page → body → sections). Without a fixed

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

WRITE INFO: > Level L4 · Arena A3 · Governs `shared/design/components/layout` + page `integrators/` + `sections/` · Type: implementation

## Problem

Screens are built by nesting containers (page → body → sections). Without a fixed
construction philosophy, sections grow into self-contained islands that load their own
data, duplicate state, and fight over layout, making pages impossible to audit and
re-compose. Akuri-OMA requires a **construction philosophy by nested containers and
dumb siblings**: one composition root, one shared state, many dumb sections.

## When to use it

Every page render (AI-03). The philosophy applies to the whole app shell (layouts,
AI-09), the page (integrator), and every section.

## Solution / implementation in this stack

**Three roles, strict direction of ownership:**

```
LAYOUT (AI-09)                    ← eager container, owns <router-outlet>
 └─ PAGE (AI-03)                  ← orchestrator: providers + metadata, renders NO content
     └─ UNIVERSAL INTEGRATOR      ← the ONLY composition root (renders sections + page scaffolding)
         └─ SECTIONS (dumb siblings) ← render data from shared state; no own loads, no own mutations
```

**1. Nested container contract.** The container chain is enforced by the layout
contract (ÁREA B): the universal integrator root is `ds-container role="page"` wrapping
one `ds-container role="body"` (the only mandatory container). Only the layout renders
`<router-outlet>`. `<main>/<section>/<aside>/<article>` are allowed ONLY inside the
`[role=body]` chain and must carry the required ancestor tokens (STEP D2).

**2. Siblings are dumb.** The section is a **dumb component**: it receives the data it
shows from its parent (the orchestrator) through `@Input`s, is `OnPush`, and only renders.
It never injects the state service, never loads data and never mutates state; when an
interaction is needed it emits an `@Output` that the orchestrator maps to a state action.

**3. The orchestrator composes.** The **page** (its orchestrator) imports the sections,
consumes the state contract (the logic seam), lays out the page (header/body/footer) and
**passes each section its data as `@Input`s**; it may iterate data to render sibling
sections (`@for (app of state.apps(); track app.name) { <div page-body-app-card-section [app]="app"/> }`).
It is the ONLY component that knows all sections of the page. When the page needs
per-size treatment, the orchestrator renders `integrators/` instead of sections.

**4. Containers come from the DS.** The `ds-container`/`ds-row`/`ds-grid` layout
vocabulary lives in `shared/design/components/layout/` (plus `ds-header`,
`ds-page-title`, `ds-surface`, …) so nesting is token-driven and auditable
(`ds-layout-modular` rule).

Invariants (MUST):
1. The page composes the sections through the container spine; a section MAY nest
   subsections/content, but a section is never a sibling of the page (the page-level
   sections sit flat inside their grouper).
2. Sections are DUMB: they receive their data from the orchestrator via `@Input`s; no
   section injects the state service nor loads/owns the data it displays.
3. Only the layout renders `<router-outlet>`; the page/integrator never do.
4. The container spine `kind: page → area → row|block → section → subsection → content`
   is respected with the OMA container primitive (`ds-container`).
5. Interaction flows inward: section `@Output` → orchestrator → state action → (data
   service → api-sdk, AI-04); never a section calling another section or opening its own
   backend channel.

## Out of scope / limits

- The internal anatomy of a section (models, own nested markup) is free; only the
  data/state ownership rules apply.
- Cross-page shared state is not here (AI-03 scope note).
- Conforming a page to the DS chain: `how-to-conform-design-system` STEP D2/D6.

## Deterministic gate and status

- `check-layout-contract` (ÁREA B) enforces the `role="page"→"body"` chain and the
  single-`router-outlet` rule; `check-component-usage` ensures only DS containers are
  used for nesting.
- **Status:** ✅ in use — every page = 1 integrator + N dumb sections over page state
  (`modules/*/pages/*/`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
