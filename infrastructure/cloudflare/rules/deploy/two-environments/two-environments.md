---
file: two-environments.md
doc-type: RULE
level: L3
area: A2
position: 3
title: CLOUDFLARE_TWO_ENVIRONMENTS
summary: Every Cloudflare project declares separate `dev` and `prod` environments;
  secrets are per-environment and never shared or committed.
category: deploy
scope: Cloudflare projects with a `wrangler.toml` / `wrangler.jsonc`.
gate: deterministic/check-two-environments.py
actions: create, audit, fix
---

# RULE — two-environments (Cloudflare)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Cloudflare project MUST declare separate `dev` and `prod`
environments, each with its own vars/secrets; secrets are NEVER committed. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=cloudflare.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=WORKERS_FIRST.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ENV_ISOLATION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the wrangler config declares environments `dev` and `prod`; no
`vars`/`secrets` block hardcodes a production secret value. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-two-environments.py`; `--action=audit`
fails when `dev`/`prod` are not both declared or a secret-looking literal appears.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
