---
file: operation-declares-auth.md
doc-type: RULE
level: L3
area: A2
position: 4
title: OPERATION_DECLARES_AUTH
summary: In Data Connect, every connector operation declares an explicit authorization
  level with @auth.
category: connector
scope: Data Connect connector queries and mutations (`connectors/**/*.gql`).
gate: deterministic/check-operation-declares-auth.py
actions: create, audit, fix
---

# RULE — operation-declares-auth (Data Connect)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Data Connect, every connector operation MUST declare an explicit authorization level. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=dataconnect. This rule applies ONLY within Data Connect.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EXPLICIT_AUTHORIZATION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=LEAST_PRIVILEGE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `query` or `mutation` operation declares `@auth(level: ...)` on its
signature. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-operation-declares-auth.py`;
`--action=audit` fails listing every operation whose signature has no `@auth(...)`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the connectors.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
