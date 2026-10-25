---
file: schema-table-has-key.md
doc-type: RULE
level: L3
area: A2
position: 2
title: SCHEMA_TABLE_HAS_KEY
summary: >-
  In Data Connect, every `@table` type declares a primary key: an `id` field or
  a composite `key: [...]`.
category: schema
scope: Data Connect schema files (`schema/**/*.gql`).
gate: deterministic/check-schema-table-has-key.py
actions: create, audit, fix
---

# RULE — schema-table-has-key (Data Connect)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Data Connect, every `@table` type MUST declare a primary key. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=dataconnect. This rule applies ONLY within Data Connect.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ADDRESSABLE_ENTITY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_IDENTITY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `type X @table(...)` declares either an `id` field or a composite
`key: [...]` in its `@table` directive. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-schema-table-has-key.py`; `--action=audit`
fails listing every `@table` type that declares neither `id` nor `key:`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the schema.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
