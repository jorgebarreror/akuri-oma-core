---
file: no-classic-feature-shell.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_CLASSIC_FEATURE_SHELL
summary: >-
  Drift from angular-oma: an OMA feature folder is not a classic shell. A folder under
  modules/ or features/ that carries a routes file and a root component but no page
  anatomy (pages/, business/, sections/, integrators/) is a classic shape.
category: drift
scope: Angular OMA feature folders under modules/ or features/.
gate: deterministic/check-no-classic-feature-shell.py
actions: create, audit, fix
---

# RULE — no-classic-feature-shell

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a feature folder under `modules/` or `features/` MUST NOT combine a
`*.routes.ts` with a root `*.component.ts` and lack page anatomy (`pages/`,
`business/`, `sections/` or `integrators/`) — that is the classic shell, and it
belongs to `angular-classic` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular; variant=oma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MODULAR_PAGE. Drift against `classic`.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-no-classic-feature-shell.py` reads the path and
returns PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
