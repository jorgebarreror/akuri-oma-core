---
file: pdo-repository.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 1
title: RULESET_PDO_REPOSITORY
summary: The PDO baseline — environment-driven connection, prepared statements,
  exception error mode and paired transactions.
technology: pdo
applies-to: repository
rules: [pdo-connection-from-env, pdo-prepared-statements, pdo-error-mode-exception, pdo-transaction-pairing]
---

# RULESET — pdo-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the baseline every PDO data-access layer must satisfy. It is independent
of the database product.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference:
  - `pdo-connection-from-env`
  - `pdo-prepared-statements`
  - `pdo-error-mode-exception`
  - `pdo-transaction-pairing`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in
`barrel.yaml` and all belong to technology `pdo`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
