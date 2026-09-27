---
file: controller-file-suffix.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CONTROLLER_FILE_SUFFIX
summary: In NestJS, a file that declares a controller (@Controller) is named
  *.controller.ts.
category: naming
scope: NestJS files declaring a controller.
gate: deterministic/check-controller-file-suffix.py
actions: create, audit, fix
---

# RULE — controller-file-suffix (NestJS)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a file that declares a NestJS controller (`@Controller(`) MUST be named
`*.controller.ts`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=nestjs. This rule applies ONLY within NestJS.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `@Controller(` only in a `*.controller.ts` file. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-controller-file-suffix.py`; `--action=audit`
fails on any `@Controller` file not ending with `.controller.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
