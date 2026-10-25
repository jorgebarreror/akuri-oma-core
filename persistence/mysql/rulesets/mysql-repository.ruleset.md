---
file: mysql-repository.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_MYSQL_REPOSITORY
summary: >-
  The named selection of gates a MySQL-backed repository must satisfy to be
  valid. It is NOT a procedure: it only declares which rules (gates) apply.
technology: mysql
applies-to: repository
rules: [mysql-datasource-provider, mysql-connection-url, mysql-utf8mb4-charset, mysql-version-pinned]
---

# RULESET — mysql-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a MySQL-backed repository must satisfy
to be valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mysql; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `mysql-datasource-provider` — the Prisma datasource declares `provider = "mysql"`.
  - `mysql-connection-url` — no hardcoded `mysql://` literal in source.
  - `mysql-utf8mb4-charset` — MySQL uses `utf8mb4`, never `latin1`/`utf8mb3`/legacy `utf8`.
  - `mysql-version-pinned` — a `mysql:` image pins a major version and is not `latest`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `mysql`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
