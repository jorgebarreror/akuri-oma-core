---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: README
---

# Orchestrators — barrel

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: see content

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Register every orchestrator here: one row per orchestrator. Each orchestrator lives in its own
> folder with its tri-elic: `.md` (the plan) + `probabilistic/propose.md` (AI proposer) +
> `deterministic/check.py` (deterministic gate). An orchestrator verifies its preconditions,
> invokes its how-tos in canonical order, and bundles the governing rules per step.

| Orchestrator | Produces | Invokes (in order) | Bundles rules | Gate |
|--------------|----------|--------------------|---------------|------|
| `orchestrate-create-nestjs-instance/` | a NEW working NestJS backend instance in A3 (bootstrap: CLI-verified, deps, supradomains, placeholder health in src/core/, build+boot) | verify CLI → init repo → install core → scaffold entry (src/main.ts) → arrange supradomains → placeholder health module (core/) → build+boot verify → record instance in 02-instance-pool | canonical-files, source-layout, module-structure | `deterministic/check.py` — **probes for a Nest CLI at invocation**; CLI-MISSING exits 1 (does not run) |
| `orchestrate-create-module/` | a single OMA NestJS module under the correct supradomain (scaffold + minimal population, never a dead shell), ready for entities/use-cases | CLI probe → `how-to-create-module` (scaffold skeleton) → minimal controller (scaffold mode) OR entity+use-case+port chain (with-principal-entity mode) | module-structure, naming, rule-10 (scope), dual-status (entity mode) | `deterministic/check.py --instance <name> --module-name <kebab>` — **verifies the instance resolves to a real bootable A3 path, and the kebab module name is new (idempotence)**, plus CLI probe + valid supradomain; any miss exits 1 |
| `orchestrate-create-principal-entity/` | a complete principal entity end-to-end (entity → entity-detail[optional] → both use-case sets (CRUD core + workflow lifecycle) → domain-errors → ports/adapters → controller/swagger → tests → doc → build+boot) | `how-to-create-module` → `how-to-create-entity` → `how-to-create-use-cases` → `how-to-create-domain-errors` → `how-to-create-ports-adapters` → `how-to-create-endpoint` → `how-to-create-test` → `how-to-document-module` | dual-status, cross-module, zero-entities, domain-pure, no-put, crud-workflow-sets, master-detail-crud, domain-errors, bilingual-swagger | `deterministic/check.py` (form + Socratic) + `--verify` (full principal-entity skeleton: entity + both use-case sets + errors + swagger + tests) |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
