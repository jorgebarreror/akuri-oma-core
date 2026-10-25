---
file: no-db-push-in-deploy.md
doc-type: RULE
level: L3
area: A2
position: 10
title: PRISMA_NO_DB_PUSH_IN_DEPLOY
summary: The deploy path uses `prisma migrate deploy`, never `prisma db push`; `push`
  is a prototyping tool and leaves no versioned history.
category: migration
scope: Deploy contexts of a Prisma repository (package.json deploy/start/migrate/release/prestart/heroku-postbuild scripts, Dockerfile RUN lines, .github/workflows/**).
gate: deterministic/check-no-db-push-in-deploy.py
actions: create, audit, fix
---

# RULE — no-db-push-in-deploy (Prisma)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: no deploy context MUST invoke `prisma db push`; deploy MUST apply the
versioned history with `prisma migrate deploy`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=prisma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MIGRATION_HISTORY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DETERMINISTIC_DEPLOY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no deploy context invokes `prisma db push`. Deploy contexts are
`package.json` scripts whose name matches `deploy|start|migrate|release|prestart|heroku-postbuild`,
Dockerfile `RUN` lines, and files under `.github/workflows/**`. A `db push` in a script
named `db:push` or `dev` is NOT a deploy context and MUST NOT fail. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-db-push-in-deploy.py`; `--action=audit`
parses the scripts of every `package.json`, the Dockerfile `RUN` instructions and the
workflow files, and fails listing every deploy context that contains `prisma db push`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
