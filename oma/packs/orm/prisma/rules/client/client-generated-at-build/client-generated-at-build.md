---
file: client-generated-at-build.md
doc-type: RULE
level: L3
area: A2
position: 6
title: PRISMA_CLIENT_GENERATED_AT_BUILD
summary: >-
  `prisma generate` runs in the build, never at runtime/deploy; the shipped
  artifact already carries the generated client.
category: client
scope: A Prisma repository with a package.json build script or a Dockerfile.
gate: deterministic/check-client-generated-at-build.py
actions: create, audit, fix
---

# RULE — client-generated-at-build (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the generated Prisma client MUST be produced in the build step; the deploy
path MUST NOT depend on generating the client at runtime. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=GENERATED_CLIENT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=IMMUTABLE_ARTIFACT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: `prisma generate` runs in a build context, meaning either a `package.json`
script named `build`, `prebuild`, `prepare`, `postinstall` or `prestart`, or a
Dockerfile `RUN` inside a build stage (an intermediate stage, or a stage whose name
contains `build`). A `prisma generate` in `dev`, `test` or any other script does NOT
count. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-client-generated-at-build.py`;
`--action=audit` fails when neither a build script nor a build-stage Dockerfile `RUN`
runs `prisma generate`; it no longer scans CI configs or the whole `package.json`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
