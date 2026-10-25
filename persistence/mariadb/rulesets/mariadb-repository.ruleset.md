---
file: mariadb-repository.ruleset.md
doc-type: RULESET
level: L3
area: A2
position: 1
title: RULESET_MARIADB_REPOSITORY
summary: >-
  The named selection of MariaDB gates a repository must satisfy to be valid.
  It is NOT a procedure: it only declares which rules (gates) apply.
technology: mariadb
applies-to: repository
rules: [mariadb-datasource-provider, mariadb-connection-url, mariadb-utf8mb4-charset, mariadb-version-pinned]
---

# RULESET — mariadb-repository

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the named selection of gates that a MariaDB repository must satisfy to be
valid. It is composed BY REFERENCE and never mixes technologies.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb; APPLIES-TO=repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RULESET_AS_SELECTION (gates by reference).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_BY_REFERENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SELECTION

### SECTION 01-RULES

WRITE INFO: this ruleset selects, by reference, the gates:
  - `mariadb-datasource-provider` — the MariaDB Prisma datasource declares the provider `mysql`.
  - `mariadb-connection-url` — the connection string comes from env, never hardcoded.
  - `mariadb-utf8mb4-charset` — MariaDB uses `utf8mb4`, never `latin1` or `utf8mb3`.
  - `mariadb-version-pinned` — the `mariadb:` image pins a major version, never `latest`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the ruleset is valid when every selected rule resolves to a gate in the
barrel `barrel.yaml` and all belong to technology `mariadb`.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
