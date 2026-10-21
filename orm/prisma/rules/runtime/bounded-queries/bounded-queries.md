---
file: bounded-queries.md
doc-type: RULE
level: L3
area: A2
position: 12
title: PRISMA_BOUNDED_QUERIES
summary: No unbounded `findMany()`; every list read bounds its result with
  `take`/`select` or a `cursor`, avoiding the P6009 query-response-size error.
category: runtime
scope: TypeScript/JavaScript data-access code in a Prisma repository.
gate: deterministic/check-bounded-queries.py
actions: create, audit, fix
---

# RULE — bounded-queries (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every `findMany(` call MUST bound its result with `take:`, `select:` or a
`cursor:`; an unbounded find can exceed the query response size. — MUST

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

WRITE RULE: no `findMany(` call omits `take`, `select` and `cursor` together. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-bounded-queries.py`; `--action=audit`
fails listing every unbounded `findMany(` call site.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
