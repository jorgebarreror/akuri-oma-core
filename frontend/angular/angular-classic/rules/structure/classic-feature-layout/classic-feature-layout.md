---
file: classic-feature-layout.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CLASSIC_FEATURE_LAYOUT
summary: >-
  A classic Angular feature folder carries a routes (or module) file and at least one
  standalone component, and holds no OMA layer folders. Root app routes/modules and
  infrastructure folders are exempt.
category: structure
scope: Classic Angular feature folders.
gate: deterministic/check-classic-feature-layout.py
actions: create, audit, fix
---

# RULE — classic-feature-layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a feature folder with a `*.routes.ts` or `*.module.ts` (excluding the root
`app.routes.ts` / `app.module.ts`) MUST contain at least one `*.component.ts` and MUST
NOT contain `business/`, `sections/` or `integrators/` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_FEATURE_FOLDER (routes + component + service).

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-classic-feature-layout.py` reads the path and returns
PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
