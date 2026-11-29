---
file: how-to-page-refactor.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_PAGE_REFACTOR
summary: >-
  en: Strangler recipe to refactor a page whose structure was conceived at
  different times — freeze the current page as legacy, create a clean-slate page at
  the original path, and migrate one element at a time. es: Receta strangler para
  refactorizar una página sin big-bang.
---

# How-to: refactor a page (legacy → clean slate → migrate)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: refactor a page whose structure was conceived at different moments,
without a big-bang rewrite, by freezing the current page as legacy and rebuilding a
clean-slate page at the original path, migrating one element at a time. es:
refactorizar una página sin reescritura total.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=STRANGLER_FIG; ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE-HOW-TO

### SECTION 01-STEPS

WRITE RULE: STEP 1 — freeze the current page: `git mv
modules/<module>/pages/<page>/ modules/<module>/pages/_legacy/<page>/` (keep the
folder name inside `_legacy/` for traceability). — MUST
WRITE RULE: STEP 2 — create the clean-slate page at the ORIGINAL path
`modules/<module>/pages/<page>/` with the orchestrator (`<page>.page.ts`),
`integrators/` (+ `index.ts`), `sections/` (+ `index.ts`), `business/`, `docs/` and
`i18n/`; the orchestrator renders ONLY the canonical skeleton
`page → area(header) → row(section) → area(body)`. — MUST
WRITE RULE: STEP 3 — keep the ROUTE untouched: it already points to the original
path, so the new clean-slate page takes over transparently. — MUST
WRITE RULE: STEP 4 — the legacy subtree is DEAD CODE: nothing new imports it; it
stays only as the migration SOURCE. Do not edit it. — MUST
WRITE RULE: STEP 5 — migrate ONE element at a time (e.g. the header title, then the
actions, then a single body section): copy its markup from legacy into the new page's
integrator/sections and DELETE it from legacy the moment it is copied (single source
of truth at every step). — MUST
WRITE RULE: STEP 6 — after each migration run the page gates
(`page-composition`, `page-container-single`, `area-role-named`,
`page-descriptor-declared`) + `ng build`; a step is done only when they pass. — MUST
WRITE RULE: STEP 7 — when the legacy is empty, delete `_legacy/<page>/`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the recipe holds when the new page passes the page gates and `ng build`
at EVERY step (no step ships a broken page).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the recipe holds when the gate returns exit 0 at each migration step.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL per step.
