---
file: pdo-portability.ruleset.md
doc-type: RULESET
level: L4
area: A2
position: 2
title: RULESET_PDO_PORTABILITY
summary: The PDO portability selection — the baseline plus centralized insert-id and
  portable SQL. Failures measure database-migration debt, not baseline health.
technology: pdo
applies-to: repository
rules: [pdo-connection-from-env, pdo-prepared-statements, pdo-error-mode-exception, pdo-transaction-pairing, pdo-last-insert-id-helper, pdo-portable-sql]
---

# RULESET — pdo-portability

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the selection used when a future database migration is a real option. It
adds the two portability rules that expose dialect coupling and driver-specific
insert-id behavior.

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
  - `pdo-last-insert-id-helper`
  - `pdo-portable-sql`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in
`barrel.yaml` and all belong to technology `pdo`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
