---
file: classic-module-layout.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CLASSIC_MODULE_LAYOUT
summary: >-
  A classic NestJS FEATURE folder holds a module and at least a controller or service, with no layer folders. Root aggregators and infrastructure modules are exempt.
category: structure
scope: Classic NestJS APIs.
gate: deterministic/check-classic-module-layout.py
actions: create, audit, fix
---

# RULE — classic-module-layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a feature folder with a `*.module.ts` (excluding the root app module and aggregator folders) MUST contain at least one `*.controller.ts` or `*.service.ts` and MUST NOT contain `domain/`, `application/`, `infrastructure/`, `use-cases/`, `ports/` or `adapters/` directories — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; variant=classic.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-classic-module-layout.py` reads the path and returns PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
