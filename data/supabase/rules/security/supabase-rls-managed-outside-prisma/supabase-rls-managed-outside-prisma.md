---
file: supabase-rls-managed-outside-prisma.md
doc-type: RULE
level: L3
area: A2
position: 4
title: SUPABASE_RLS_MANAGED_OUTSIDE_PRISMA
summary: Supabase Row Level Security MUST NOT be expressed in `schema.prisma`; policies
  live in SQL under `supabase/migrations/`.
category: security
scope: Prisma schema files (`prisma/schema.prisma`) in a Supabase repository; NOT the SQL migrations.
gate: deterministic/check-supabase-rls-managed-outside-prisma.py
actions: create, audit, fix
---

# RULE — supabase-rls-managed-outside-prisma (Supabase)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: Row Level Security MUST NOT be expressed in `schema.prisma`; RLS policies
MUST live in SQL under `supabase/migrations/`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=supabase. This rule applies ONLY within Prisma schemas.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=RLS_IN_SQL; ARCH_PATTERN=PRISMA_ORM.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SEPARATION_OF_CONCERNS; DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `schema.prisma` contains no RLS keyword — no `ENABLE ROW LEVEL SECURITY`,
no `CREATE POLICY`, no `ROW LEVEL SECURITY`; those statements belong to the SQL
migrations. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-supabase-rls-managed-outside-prisma.py`;
`--action=audit` fails listing every `schema.prisma` that contains an RLS keyword, and
passes when none is found.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schemas.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
