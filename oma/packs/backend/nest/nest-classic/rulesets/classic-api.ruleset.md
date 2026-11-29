---
file: classic-api.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_NEST_CLASSIC_API
summary: >-
  The gates a classic NestJS API must satisfy: neutral conventions from nest-base,
  classic module layout, services that own data access, and no layer folders.
technology: nest
applies-to: api
rules: [controller-file-suffix, service-file-suffix, module-file-suffix, one-class-per-file, classic-module-layout, classic-service-owns-data, no-layered-folders, no-global-layers]
---

# RULESET — nest-classic api

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: classic NestJS modules with services that own data access. It includes the
neutral base rules and adds the classic layout, the controller/data boundary and the
two drift gates.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nest; APPLIES-TO=api.

## CHAPTER 3: THE-SELECTION

WRITE INFO: neutral from `nest-base`: `controller-file-suffix`, `service-file-suffix`,
`module-file-suffix`, `one-class-per-file`. Classic: `classic-module-layout`,
`classic-service-owns-data`. Drift: `no-layered-folders`, `no-global-layers`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: valid when every selected rule resolves to a gate (including the included
base pack) and the pack passes `check-packs`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
