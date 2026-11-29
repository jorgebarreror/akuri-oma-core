---
file: worker-static-assets.md
doc-type: RULE
level: L3
area: A2
position: 2
title: CLOUDFLARE_WORKER_STATIC_ASSETS
summary: A frontend is deployed as a Cloudflare Worker with static assets
  (`assets.directory`), not served from a separate static host.
category: deploy
scope: Frontend projects with a `wrangler.toml` / `wrangler.jsonc`.
gate: deterministic/check-worker-static-assets.py
actions: create, audit, fix
---

# RULE — worker-static-assets (Cloudflare)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a frontend MUST be deployed as a Cloudflare Worker with static assets via
`assets.directory` in `wrangler.toml`/`wrangler.jsonc`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=cloudflare. Applies to frontend deployments.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=WORKERS_FIRST.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STATIC_ASSETS_ON_WORKER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the frontend's wrangler config declares `assets.directory` pointing at the
built output. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-worker-static-assets.py`; `--action=audit`
fails when no wrangler config declares `assets.directory`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the frontend project.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
