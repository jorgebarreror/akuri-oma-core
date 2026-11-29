---
file: no-global-layers.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_GLOBAL_LAYERS
summary: >-
  Classic APIs do not use global domain/application/infrastructure layers.
category: drift
scope: Classic NestJS APIs.
gate: deterministic/check-no-global-layers.py
actions: create, audit, fix
---

# RULE — no-global-layers

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a classic API MUST NOT contain `src/domain`, `src/application` or `src/infrastructure` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; variant=classic.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-no-global-layers.py` reads the path and returns PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
