---
file: datasource-url-from-env.md
doc-type: RULE
level: L3
area: A2
position: 4
title: PRISMA_DATASOURCE_URL_FROM_ENV
summary: The Prisma datasource URL never comes from a literal; it is read from the
  environment via `env("...")`, so the same schema runs in every environment.
category: connection
scope: Prisma schema files (`prisma/schema.prisma`).
gate: deterministic/check-datasource-url-from-env.py
actions: create, audit, fix
---

# RULE — datasource-url-from-env (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every `datasource` block MUST set `url = env("<VAR>")`; a hardcoded
connection literal MUST NOT appear in the schema. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma. Provider-agnostic: the variable is named by the product pack.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ENV_DRIVEN_CONNECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TWELVE_FACTOR_CONFIG.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: each `datasource` block declares `url = env("...")`; no scheme literal
(`postgres://`, `mysql://`, …) is hardcoded. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-datasource-url-from-env.py`;
`--action=audit` fails when a datasource lacks an `env(...)` url or embeds a literal URL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the Prisma schema.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
