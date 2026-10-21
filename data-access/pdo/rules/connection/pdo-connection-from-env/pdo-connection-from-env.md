---
file: pdo-connection-from-env.md
doc-type: RULE
level: L4
area: A2
position: 1
title: RULE_PDO_CONNECTION_FROM_ENV
summary: The PDO connection is built from environment variables, never from hardcoded credentials.
category: connection
scope: the PDO connection provider under config/.
gate: deterministic/check-pdo-connection-from-env.py
actions: create, audit, fix
---

# RULE — pdo-connection-from-env

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: environment-driven configuration keeps credentials out of the repository and lets the same code run in every environment.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; PHP 8.2; the database product is composed by reference.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTION_FROM_ENV.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_CONNECTION_PROVIDER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the PDO connection MUST be built with `getenv()` values and MUST NOT contain a literal password or secret. — MUST

### SECTION 02-THE-GATE

WRITE INFO: `deterministic/check-pdo-connection-from-env.py` finds the PDO configuration, requires `getenv()` and reports literal credentials.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
