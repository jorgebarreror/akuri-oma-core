---
file: client-binary-shipped.md
doc-type: RULE
level: L3
area: A2
position: 7
title: PRISMA_CLIENT_BINARY_SHIPPED
summary: A containerized Prisma app copies the generated client and query engine into
  the final image stage from a previous stage, so the artifact runs without a runtime
  generate.
category: client
scope: A Prisma repository with a Dockerfile that runs `prisma generate`.
gate: deterministic/check-client-binary-shipped.py
actions: create, audit, fix
---

# RULE — client-binary-shipped (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: when the app is containerized with a Dockerfile that runs
`prisma generate`, the final stage MUST copy the generated client / query engine
(`node_modules/.prisma`, `@prisma/client`, or the declared `output`) from a previous
stage. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MULTISTAGE_IMAGE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SELF_CONTAINED_ARTIFACT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a Dockerfile that generates the client MUST copy the generated client /
engine into the FINAL stage with a `COPY --from=<a previous stage>` whose source
contains `.prisma` or `@prisma/client`. A COPY in an intermediate stage does NOT
count, and a single-stage Dockerfile FAILS because it cannot copy from a previous
stage. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-client-binary-shipped.py`; it parses the
`FROM ... [AS name]` stages, identifies the final stage, and `--action=audit` fails
when the client is not copied there from a previous stage (or when the Dockerfile has
a single stage).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
