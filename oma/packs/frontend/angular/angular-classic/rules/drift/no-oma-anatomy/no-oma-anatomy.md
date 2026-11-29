---
file: no-oma-anatomy.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_OMA_ANATOMY
summary: >-
  Drift from angular-classic: a classic Angular app carries no OMA page anatomy — no
  business/sections/integrators folders, no *.page.ts / *.section.ts / *.integrator.ts
  role files and no @akuri-page marker.
category: drift
scope: Classic Angular apps.
gate: deterministic/check-no-oma-anatomy.py
actions: create, audit, fix
---

# RULE — no-oma-anatomy

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a classic Angular app MUST NOT contain `business/`, `sections/` or
`integrators/` folders, `*.page.ts` / `*.section.ts` / `*.integrator.ts` files, or the
`@akuri-page` marker — those shapes belong to `angular-oma` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_FEATURE_FOLDER. Drift against `oma`.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-no-oma-anatomy.py` reads the path and returns
PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
