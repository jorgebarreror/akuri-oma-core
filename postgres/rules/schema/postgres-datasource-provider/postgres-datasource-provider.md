---
file: postgres-datasource-provider.md
doc-type: RULE
level: L3
area: A2
position: 1
title: POSTGRES_DATASOURCE_PROVIDER
summary: In a Prisma schema, the datasource block declares `provider = "postgresql"`,
  binding the schema of record to the PostgreSQL product.
category: schema
scope: Prisma schema files (`prisma/schema.prisma`).
gate: deterministic/check-postgres-datasource-provider.py
actions: create, audit, fix
---

# RULE — postgres-datasource-provider (Postgres)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Prisma `datasource` block MUST declare `provider = "postgresql"`,
so the schema of record is bound to the PostgreSQL product. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=postgres. This rule applies ONLY within Prisma schemas.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `datasource` block declares `provider = "postgresql"`; no other
provider value is accepted by this product pack. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-postgres-datasource-provider.py`;
`--action=audit` fails listing every datasource whose provider is absent or not
`postgresql`. When no `schema.prisma` exists the rule is not applicable and PASSES.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schema.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
