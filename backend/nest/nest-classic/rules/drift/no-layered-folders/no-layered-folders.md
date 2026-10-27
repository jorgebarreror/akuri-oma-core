---
file: no-layered-folders.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_LAYERED_FOLDERS
summary: >-
  Classic modules do not grow per-module domain/application/infrastructure folders.
category: drift
scope: Classic NestJS APIs.
gate: deterministic/check-no-layered-folders.py
actions: create, audit, fix
---

# RULE — no-layered-folders

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a classic API MUST NOT contain directories named `domain`, `application`, `infrastructure`, `use-cases`, `ports` or `adapters` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; variant=classic.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-no-layered-folders.py` reads the path and returns PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
