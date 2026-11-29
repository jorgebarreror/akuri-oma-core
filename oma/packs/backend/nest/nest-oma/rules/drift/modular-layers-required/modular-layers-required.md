---
file: modular-layers-required.md
doc-type: RULE
level: L3
area: A2
position: 1
title: MODULAR_LAYERS_REQUIRED
summary: >-
  In the modular-hexagonal NestJS variant, every feature module lives with its own
  domain/application/interface/infrastructure layers; a flat classic module is drift.
category: drift
scope: NestJS modules of the modular-hexagonal variant.
gate: deterministic/check-modular-layers-required.py
actions: create, audit, fix
---

# RULE — modular-layers-required

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a feature module under `modules/` (excluding `common/`, `core/`, `shared/`
and `health`) MUST contain at least one of `domain/`, `application/`, `interface/` or
`infrastructure/`. A flat feature module is the classic variant and is drift here. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; variant=modular-hexagonal.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-modular-layers-required.py` scans `*.module.ts` and
fails when the module folder has no layer directory.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
