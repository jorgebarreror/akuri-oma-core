---
file: schema-unique-type-names.md
doc-type: RULE
level: L3
area: A2
position: 1
title: SCHEMA_UNIQUE_TYPE_NAMES
summary: In Data Connect, every `type` name is unique across the whole schema.
category: schema
scope: Data Connect schema files (`schema/**/*.gql`).
gate: deterministic/check-schema-unique-type-names.py
actions: create, audit, fix
---

# RULE — schema-unique-type-names (Data Connect)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Data Connect, every `type` name MUST be unique across the whole schema. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=dataconnect. This rule applies ONLY within Data Connect.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SCHEMA_NAMESPACE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_TYPE_ONE_DECLARATION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no `type <Name>` is declared in more than one file under `schema/`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-schema-unique-type-names.py`; `--action=audit`
fails listing every `type` declared more than once and the files that declare it.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the schema.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
