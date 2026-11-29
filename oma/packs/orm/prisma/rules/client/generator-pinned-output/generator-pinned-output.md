---
file: generator-pinned-output.md
doc-type: RULE
level: L3
area: A2
position: 5
title: PRISMA_GENERATOR_PINNED_OUTPUT
summary: The Prisma generator declares `provider` and `output`, and the manifest
  that owns the schema pins `prisma` and `@prisma/client` to exact versions.
category: client
scope: A Prisma repository (`schema.prisma` + the package.json that owns it).
gate: deterministic/check-generator-pinned-output.py
actions: create, audit, fix
---

# RULE — generator-pinned-output (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the `generator` block MUST declare `provider` and `output`, and the
manifest that owns the schema (the nearest `package.json` that declares `prisma` or
`@prisma/client`, walking up from the schema directory) MUST pin `prisma` and
`@prisma/client` to exact versions (no `^`, `~`, `*`, `latest` or `workspace:`). — MUST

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

WRITE RULE: `generator` declares `provider` and `output`; the manifest that owns
the schema pins `prisma` and `@prisma/client` to exact versions. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-generator-pinned-output.py`. It prefers
`<path>/prisma/schema.prisma` (else the first `**/schema.prisma` within depth 5),
resolves the manifest by walking up from the schema directory to the nearest
`package.json` that declares prisma, and `--action=audit` fails when the schema is
absent, no manifest declares prisma, the generator lacks `provider` or `output`, or
either prisma version is not exact.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
