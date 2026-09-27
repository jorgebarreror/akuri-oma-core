---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Each technology declared in `01-tech-stack/` gets a construction specification:the **rules** that
---

# Specifications — Construction Specs per Technology

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Each technology declared in `01-tech-stack/` gets a construction specification:the **rules** that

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

WRITE INFO: > File: 03-project-specs/README.md
> Level: L4 (per-technology) · Area: A2 (declares) · Produced by: per-tech spec authoring
> Position:the construction machine of the project. Builds, then deploys.

Each technology declared in `01-tech-stack/` gets a construction specification:the **rules** that
govern it,the **how-tos** that construct one artifact,and the **orchestrators** that assemble
composite actions — the L4 triad(Rule · How-To · Orchestrator)made concrete.

**Rule vs Specification (critical,, do not misname)..** `rules/` holds ONLY the few STRICT invariants —
a MUST with no exception.. Everything that is a construction convention lives as a **how-to**, NOT as
a rule.. The `how-to-write-a-specification` gate FAILS a spec whose `rules/` lists construction
conventions..

Build order(matches lifecycle):these specs are authored BEFORE deployment — **first build, then deploy.**

## Layout — mirrors tech-stack(layer/tech), one spec per technology

```
03-project-specs/
├── _template/                 reusable skeleton to replicate a new technology spec
├── backend/nestjs/            rules/ how-tos/ orchestrators/
├── backend/orval/             (light)
├── frontend/angular/          rules/ how-tos/ orchestrators/   <- also folds lucide/tailwind
├── frontend/capacitor/        rules/ how-tos/ orchestrators/
├── persistence/dataconnect/   rules/ how-tos/ orchestrators/
├── persistence/firestore/     (light)
└── persistence/sqlite-prisma/ rules/ how-tos/ orchestrators/
```

## Full vs light trios

- **Full trio** (technologies that orchestrate construction):`nestjs`, `angular`, `capacitor`, `dataconnect`, `sqlite-prisma`..
- **Light spec**((only canonical-files + key conventions):`orval`, `firestore`..
- **Utility libraries**(`lucide`, `tailwind-4`)are NOT layers — their conventions are folded into
  `frontend/angular/`, not separate folders.,

## Which files to author here (per technology)

Per tech spec folder:
- `rules/<rule>/` — ONE rule per folder, co-located:`<rule>.md` + `probabilistic/propose-<rule>.md`
  + `deterministic/check-<rule>.py` (proximity, L1 rule 9). The first rule is always `canonical-files`..
- `how-tos/<how-to>/` — atomic construction procedures:`<how-to>.template.md` + `deterministic/check.py`
  + `probabilistic/propose.md` (+ tests where they apply..
- `orchestrators/<orchestrate-topic>.md` — preconditions → ordered how-to invocation → bundled
  governing rules per step.. Each orchestrator registers in `orchestrators/README.md` (the barrel..
- `README.md` — the per-tech barrel: element-id, version, what the spec governs.,

## Source of truth / coherence

- The real monorepo(A3)is the source of truth.. A spec MUST match `01-tech-stack/` versions and
  `02-instance-pool/` locations;a stale spec is corrected to match reality, never "adjusted"..
- Rebalancing across technologies: add a rule only when it governs that tech (specific), never a
  transversal one(that is a project-level rule, not buried in a tech spec.,

## Provenance
- The machinery here mirrors `akuri-oma-specifications/invesnetwork/03-project-specs/` (the A2 exemplar,
  adapted to AkuriMarket's instances,, modules,, and domain.. Rules/how-tos/orchestrators are authored
  conformant; never copy-pasted blind..

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
