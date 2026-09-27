---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Each technology declared in `01-tech-stack/` gets a construction specification: the **rules**
---

# Specifications — Construction Specs per Technology

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Each technology declared in `01-tech-stack/` gets a construction specification: the **rules**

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
> Position: the construction machine of the project. Builds, then deploys (see 04-deployment when it lands).

Each technology declared in `01-tech-stack/` gets a construction specification: the **rules**
that govern it, the **how-tos** that construct one artifact, and the **orchestrators** that
assemble composite actions — the L4 triad (Rule · How-To · Orchestrator) made concrete.

**Rule vs Specification (critical, do not misname).** `rules/` holds ONLY the few STRICT
invariants — a MUST with no exception (e.g. no-host-content, cross-module no-direct-import,
dual-status, zero-entities). Everything that is a **construction convention** (module-structure,
naming, controllers-endpoints, use-cases, test-files, documentation…) is a **specification** and
lives as a **how-to**, NOT as a rule. Few rules, very strict, beats many rules with exceptions.

Build order (matches lifecycle): these specs are authored BEFORE deployment — **first build,
then deploy.**

## Layout — mirrors tech-stack (layer/tech), one spec per technology

```
03-project-specs/
├── _template/                 reusable skeleton to replicate a new technology spec
├── backend/nestjs/            rules/ how-tos/ orchestrators/
├── frontend/angular/          rules/ how-tos/ orchestrators/   <- also folds primeng/lucide/tailwind/orval
├── frontend/react-content/    rules/ how-tos/ orchestrators/   (content apps: contract + no-host-content)
└── persistence/dataconnect/   rules/ how-tos/ orchestrators/
```

## Full vs light trios

- **Full trio** (technologies that orchestrate construction — folder `rules/ how-tos/ orchestrators/`):
  `nestjs`, `angular`, `dataconnect`, `react-content`.
- **Light spec** (only canonical-files + key conventions): none currently — all declared techs are
  full trios.
- **Utility libraries** (`primeng`, `lucide`, `tailwind-4`, `orval`) are NOT layers — their
  conventions are folded into `frontend/angular/` (they are used there), not separate folders.

## Which files to author here (per technology)

Per tech spec folder:
- `rules/<rule>/` — ONE rule per folder, co-located: `<rule>.md` + `probabilistic/propose-<rule>.md`
  + `deterministic/check-<rule>.py` (proximity, L1 rule 9). The first rule is always `canonical-files`.
- `how-tos/<how-to>/` — atomic construction procedures: `<how-to>.template.md` + `deterministic/check.py`
  (+ `probabilistic/propose.md` when useful).
- `orchestrators/<orchestrator>/` — composite actions that assemble rules + how-tos against a
  `vertical.md` (feature) or a module.

## Status

| Technology | Spec folder | Status |
|------------|-------------|--------|
| `backend.nestjs.api` | `backend/nestjs/` | declared — to be authored |
| `persistence.dataconnect` | `persistence/dataconnect/` | declared — to be authored |
| `frontend.angular.platform` | `frontend/angular/` | declared — to be authored |
| `frontend.react.content` | `frontend/react-content/` | declared — to be authored |

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
