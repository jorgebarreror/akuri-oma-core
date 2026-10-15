---
file: supabase-env-keys.md
doc-type: RULE
level: L3
area: A2
position: 5
title: SUPABASE_ENV_KEYS
summary: The `service_role` key MUST come from the environment and MUST NOT be
  hardcoded in source; it bypasses Row Level Security and is never committed.
category: security
scope: Source and configuration files of a Supabase repository; `.env.example` is skipped.
gate: deterministic/check-supabase-env-keys.py
actions: create, audit, fix
---

# RULE — supabase-env-keys (Supabase)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the `service_role` key MUST be read from the environment and MUST NOT be
hardcoded in source. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=supabase. This rule applies to every source and config file of
the repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ENV_DRIVEN_SECRETS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=LEAST_PRIVILEGE; DESIGN_PATTERN=NEVER_COMMIT_SECRETS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no source or config file embeds a `service_role` JWT literal nor a
`SUPABASE_SERVICE_ROLE_KEY=<value>` assignment; the key is read from the environment.
`.env.example` is exempt. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-supabase-env-keys.py`; `--action=audit`
fails listing every file with a hardcoded JWT or `SUPABASE_SERVICE_ROLE_KEY=<value>`,
and passes when none is found.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the scanned files.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
