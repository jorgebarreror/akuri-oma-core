---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Strangler how-to to refactor an Akuri-OMA Angular page (legacy → clean
  slate → migrate) without a big-bang rewrite.
---

# angular-akuri-page-refactor

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Strangler how-to to refactor an Akuri-OMA Angular page whose
structure was conceived at different moments, without a big-bang rewrite.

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

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: en: freeze the current page as `_legacy/<page>/`, create a clean-slate
page at the ORIGINAL path (the route keeps working), then migrate one element at a
time, gating every step. The composition it converges to is
`rules/structure/page-composition`.

| es: congelar la página actual como `_legacy/<page>/`, crear una página limpia en
la ruta original (la ruta sigue funcionando) y migrar elemento a elemento,
validando cada paso.

## Steps

1. `git mv modules/<module>/pages/<page>/ modules/<module>/pages/_legacy/<page>/`
2. Create the clean-slate page at the original path (orchestrator + integrators +
   sections + business + docs + i18n) rendering only `page → area(header) → row → area(body)`.
3. Keep the route untouched.
4. Legacy = dead code (migration source only).
5. Migrate ONE element at a time; delete it from legacy as you copy it.
6. After each step: page gates + `ng build`.
7. Delete `_legacy/<page>/` when empty.

## Verify

en: a step is done only when the page gates (`page-composition`,
`page-container-single`, `area-role-named`, `page-descriptor-declared`) pass and
`ng build` is green.

| es: un paso está hecho solo cuando los gates de página pasan y `ng build` está verde.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the recipe holds when the gate returns exit 0 at each migration step.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
