---
file: page-architecture-declared.md
doc-type: RULE
level: L3
area: A2
position: 4
title: PAGE_ARCHITECTURE_DECLARED
summary: The page orchestrator declares, in a comment block (marker @akuri-page), the
  architecture that defines the page — declare, don't infer.
category: structure
scope: Angular page orchestrators (`*.page.ts`).
gate: deterministic/check-page-architecture-declared.py
actions: create, audit, fix
---

# RULE — page-architecture-declared (Angular / Akuri-OMA structural norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the page orchestrator MUST declare its architecture in a comment block (declare, don't infer). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_ARCHITECTURE (the artifact carries the truth).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_OVER_INFERRED.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the orchestrator contains a comment block with the marker `@akuri-page` and
the keys `page`, `route`, `view`, `function`, `spine` (and optionally `sections`, `logic`,
`lifecycle`). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-architecture-declared.py`. `--action=audit`
fails on any `*.page.ts` whose architecture block is missing or lacks a required key.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
