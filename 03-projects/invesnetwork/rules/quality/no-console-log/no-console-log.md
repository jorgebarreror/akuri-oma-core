---
file: no-console-log.md
doc-type: RULE
level: L2
area: A2
position: 1
title: NO_CONSOLE_LOG
summary: In InvesNetwork application code, no console.log/console.debug; use the
  project logger.
category: quality
scope: InvesNetwork application TypeScript code.
gate: deterministic/check-no-console-log.py
actions: create, audit, fix
---

# RULE — no-console-log (InvesNetwork)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: InvesNetwork application TypeScript code MUST NOT contain
`console.log`/`console.debug`; it uses the project logger. — MUST NOT

WRITE INFO: this is a PROJECT rule: it narrows the technology rules for THIS project.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: applies to the technologies used by InvesNetwork (angular, nestjs).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `console.log`/`console.debug` in application `.ts` files
(excluding `*.spec.ts`). — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-console-log.py`; `--action=audit`
fails on any offending file.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the project code.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
