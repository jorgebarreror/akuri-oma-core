---
file: generator-pinned-output.md
doc-type: RULE
level: L3
area: A2
position: 5
title: PRISMA_GENERATOR_PINNED_OUTPUT
summary: The Prisma generator declares `provider` and `output`, and the CLI/client
  versions are pinned in `package.json`, so the generated client is reproducible.
category: client
scope: A Prisma repository (`schema.prisma` + `package.json`).
gate: deterministic/check-generator-pinned-output.py
actions: create, audit, fix
---

# RULE — generator-pinned-output (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the `generator client` block MUST declare `provider` and `output`, and
`package.json` MUST pin `prisma` and `@prisma/client`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=GENERATED_CLIENT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REPRODUCIBLE_BUILD.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `generator client` declares `provider`; `output` is declared (or the client
is committed); `package.json` lists `prisma` and `@prisma/client` with a pinned range. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-generator-pinned-output.py`;
`--action=audit` fails when the generator is missing, or the client dependency is absent.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
