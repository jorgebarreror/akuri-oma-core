---
file: service-file-suffix.md
doc-type: RULE
level: L3
area: A2
position: 2
title: SERVICE_FILE_SUFFIX
summary: In NestJS, a class named `*Service` lives in a `*.service.ts` file.
category: naming
scope: NestJS source files.
gate: deterministic/check-service-file-suffix.py
actions: create, audit, fix
---

# RULE — service-file-suffix (NestJS)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in NestJS, a class named `*Service` MUST live in a `*.service.ts` file. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nestjs. This rule applies ONLY within NestJS.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ONE_THING_ONE_FILE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONAL_SUFFIX.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every class whose name ends in `Service` is declared in a `*.service.ts` file. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-service-file-suffix.py`; `--action=audit`
fails on any file declaring a `*Service` class without the `.service.ts` suffix.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the module.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
