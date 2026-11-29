---
file: bounded-queries.md
doc-type: RULE
level: L3
area: A2
position: 12
title: PRISMA_BOUNDED_QUERIES
summary: Every top-level `findMany()` MUST bound rows with a top-level `take` or
  `cursor`; `select` limits columns, not rows, and nested keys do not count.
category: runtime
scope: TypeScript/JavaScript data-access code in a Prisma repository.
gate: deterministic/check-bounded-queries.py
actions: create, audit, fix
---

# RULE — bounded-queries (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every `findMany(` call MUST bound its rows with a top-level `take:` or
`cursor:` in its argument object. `select:` limits columns, not rows, so it does not
satisfy the rule, and a nested `take:`/`cursor:`/`select:` does not count. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. This rule applies to the typed client call sites.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=REPOSITORY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=BOUNDED_READS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no top-level `findMany(` call omits `take` and `cursor` at depth 1 of
its argument object; only depth-1 keys count. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-bounded-queries.py`; `--action=audit`
fails listing `<file>:<line>` for every `findMany(` call whose argument object has
no depth-1 `take:` or `cursor:` (comments and string literals ignored, best effort).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
