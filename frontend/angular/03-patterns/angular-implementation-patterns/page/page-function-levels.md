---
file: page-function-levels.md
doc-type: PATTERN
level: L3
area: A2
position: 7
title: PAGE_FUNCTION_LEVELS
summary: >-
  The functional-complexity levels (FL0–FL4) of an Akuri-OMA page and the two-axis
  model (FL × VL): the content and the interactions are governed by the logic in business/
  and the backend; the level is declared, never inferred.
category: page
---

# PAGE_FUNCTION_LEVELS — functional complexity and the two axes

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how much logic (interactions + backend) a page has, as a declared level.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CHAPTER OF LOGIC (business/ owns the function).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs the FUNCTIONAL complexity (logic) · Type: levels

> **El contenido de la página lo gobierna la LÓGICA (resuelta en `business/` y en el
> backend). La complejidad funcional se mide por las interacciones y los datos, no por
> la vista.**

## Two independent axes

```
PÁGINA = función(FL) × vista(VL)
  FL — complejidad FUNCIONAL (lógica): QUÉ se muestra y qué pasa   → business/ + backend
  VL — complejidad de la EXPERIENCIA (vista): CÓMO se ve/experimenta → ver page-view-levels
```

They are **independent**: a read-only page can be visually complex, and a rich workflow can
be a single block. Both axes are **declared** in the descriptor (`logic.functionLevel`,
`ui.viewLevel`) — declare, don't infer.

## Functional levels (FL)

| FL | Qué hace | `business/` que exige |
|---|---|---|
| **FL0** | sin lógica: contenido estático | **ninguna** |
| **FL1** | lectura simple: carga primaria read-only | `contracts` + `state` + `data` |
| **FL2** | interacción **local** (filtros, selección, tabs) sin volver al backend | `+ models` (reusa lo cargado) |
| **FL3** | lectura + acciones que **van al backend** (refresh, submit, mutaciones) | `+ mock.data` (si aplica) |
| **FL4** | **procesos/reglas** (multi-paso, transacciones, workflows) — la regla vive en el BACKEND; aquí se orquesta | `business/` (+ flujos) |

## Invariants (MUST)

1. Functional complexity lives in `business/`, never in the view.
2. The level is **declared** (`logic.functionLevel`), never inferred.
3. A page is audited against its declared level (`page-conformance-declared`): FL0 has no
   state service; FL1..FL4 have one.
4. Business rules live in the BACKEND; the page only orchestrates them.
5. The two axes never merge: FL is logic, VL is the visual experience.

## Evidence

`invesnetwork` real pages: read-only dashboards, forms with submit, multi-step workflows —
all expressed through `business/{contracts,state,data,models}` (see `logic-layer`).

## Out of scope / limits

- The view levels (VL) are `page-view-levels.md`; the lifecycle is `page-model.md`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the levels hold when the page's declared `functionLevel` matches its
`business/` files and the two axes stay separate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
