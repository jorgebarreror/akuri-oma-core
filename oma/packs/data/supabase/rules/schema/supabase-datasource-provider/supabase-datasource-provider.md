---
file: supabase-datasource-provider.md
doc-type: RULE
level: L3
area: A2
position: 2
title: SUPABASE_DATASOURCE_PROVIDER
summary: In a Supabase repository, every `schema.prisma` datasource MUST declare
  `provider = "postgresql"` — Supabase is Postgres.
category: schema
scope: Prisma schema files (`prisma/schema.prisma`) in a Supabase repository.
gate: deterministic/check-supabase-datasource-provider.py
actions: create, audit, fix
---

# RULE — supabase-datasource-provider (Supabase)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in a Supabase repository, every `datasource` block in a Prisma schema MUST
declare `provider = "postgresql"`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=supabase. This rule applies ONLY within Prisma schemas.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=HOSTED_POSTGRES; ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `datasource` block declares `provider = "postgresql"`; no other
provider is valid for the Supabase product. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-supabase-datasource-provider.py`;
`--action=audit` fails listing every datasource whose provider is absent or not
`postgresql`, and passes when no `schema.prisma` is present (not applicable).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schemas.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
