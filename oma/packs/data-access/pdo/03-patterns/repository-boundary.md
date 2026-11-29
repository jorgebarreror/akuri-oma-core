---
file: repository-boundary.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: PATTERN_PDO_REPOSITORY_BOUNDARY
summary: Where PDO lives — a connection provider and services/repositories own SQL;
  controllers and views never touch the database.
category: 03-patterns
scope: the PDO access boundary
technology: pdo
---

# 03 Patterns / PDO repository boundary

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the database boundary is the difference between a testable service and a
controller that knows SQL. PDO belongs to one layer.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=pdo; the product pack supplies the DSN and schema rules.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTION_PROVIDER; ARCH_PATTERN=SERVICE_REPOSITORY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DEPENDENCY_INJECTION_BY_CONSTRUCTION;
DESIGN_PATTERN=BOUND_PARAMETERS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-CONNECTION-PROVIDER

WRITE INFO: one provider (`Config\Database`) reads the environment and returns a
configured PDO instance. It is the only place that knows the DSN and driver options.

### SECTION 02-SERVICE-REPOSITORY

WRITE INFO: services/repositories receive the connection by construction, execute
prepared statements and return data. They do not render or read request globals.

### SECTION 03-CONTROLLER-VIEW

WRITE INFO: controllers call services; views render the returned data. Neither one
imports `PDO` or `Config\Database`.

### SECTION 04-CHECK

WRITE INFO: `pdo-prepared-statements` and the MVC `mvc-thin-controller` /
`mvc-view-no-logic` rules enforce the boundary.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when the baseline PDO ruleset and the MVC baseline pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
