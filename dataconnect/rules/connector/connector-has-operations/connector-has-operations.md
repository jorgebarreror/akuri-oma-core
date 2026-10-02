---
file: connector-has-operations.md
doc-type: RULE
level: L3
area: A2
position: 5
title: CONNECTOR_HAS_OPERATIONS
summary: In Data Connect, every connector declares at least one query or mutation.
category: connector
scope: Data Connect connectors (`connectors/*/*.gql`).
gate: deterministic/check-connector-has-operations.py
actions: create, audit, fix
---

# RULE — connector-has-operations (Data Connect)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Data Connect, every connector MUST declare at least one operation. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=dataconnect. This rule applies ONLY within Data Connect.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTOR_AS_UNIT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NO_EMPTY_CONNECTOR.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every directory under `connectors/` declares at least one `query` or
`mutation` across its `*.gql` files. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-connector-has-operations.py`;
`--action=audit` fails listing every connector directory that declares no operation.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the connectors.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
