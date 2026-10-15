---
file: mariadb-datasource-provider.md
doc-type: RULE
level: L3
area: A2
position: 1
title: MARIADB_DATASOURCE_PROVIDER
summary: Prisma has no `mariadb` provider; a schema that targets MariaDB declares
  `provider = "mysql"` in its datasource block.
category: schema
scope: Prisma schema files (`prisma/schema.prisma`) targeting MariaDB.
gate: deterministic/check-mariadb-datasource-provider.py
actions: create, audit, fix
---

# RULE — mariadb-datasource-provider (MariaDB)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in a Prisma schema that targets MariaDB, the `datasource` block MUST declare the provider `mysql`, because Prisma ships no `mariadb` provider. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=mariadb. This rule applies ONLY within Prisma schemas that use MariaDB.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=PRODUCT_MAPS_TO_PROVIDER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the `datasource` block declares the provider `mysql`; the pseudo-provider `mariadb` is never used. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-mariadb-datasource-provider.py`; `--action=audit` fails when a `schema.prisma` datasource provider is not `mysql`, and passes when no `schema.prisma` exists.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schemas.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
