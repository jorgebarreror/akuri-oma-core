---
file: no-secrets-in-repo.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_SECRETS_IN_REPO
summary: No secret material — private keys, service-account JSON, a real .env — is
  present in the repository. Technology-agnostic; valid for any project.
category: secrets
scope: any repository (technology-agnostic).
gate: deterministic/check-no-secrets-in-repo.py
actions: create, audit, fix
---

# RULE — no-secrets-in-repo

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: no secret material MUST be present in the repository: no private key, no
service-account JSON, no `.env` with real keys. — MUST NOT

WRITE INFO: this is a methodology rule: it is technology-agnostic and valid for any
system, at any technology.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC. No technology is owned here.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no private key, no service-account JSON and no real-key `.env` inside the
tracked repository. — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-no-secrets-in-repo.py`. `--action=audit`
fails on any secret material; create/fix report the offenders (secrets are never
auto-deleted: they must be rotated and moved by a human).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the repository.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
