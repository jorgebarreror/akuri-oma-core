---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: The construction machine of the integrated AkuriMarket backend. What governs it (rules), how
---

# Specification — Backend NestJS 11

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The construction machine of the integrated AkuriMarket backend. What governs it (rules), how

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

WRITE INFO: > Element-id: `backend.nestjs.api` · Version: 11 (`@nestjs/core ^11.0.1`)
> Level: L4 (per-technology) · Area: A2 (declares) · Coherence: `akuri-market-backend/`, entry `src/main.ts` (A3)

The construction machine of the integrated AkuriMarket backend. What governs it (rules), how
each artifact is built (how-tos), and how composite actions are assembled (orchestrators).

## Hexagonal modular — the modified scope (THIS is the architecture, fixed here)

AkuriMarket's backend follows a **hexagonal modular architecture, with a scope modification**.
Hexagonal (portfolio) means: core domain, independent of external adapters; use-cases orchestrate;
ports/adapters sit at the boundary. The AkuriMarket **modification**:

- **High granularity by module**: each business module is a self-contained hexagonal slice with
  its OWN ports and adapters. There is NO shared "hexagonal core" — the core is distributed per module.
- **No direct cross-module import** (must use shared ports or the event emitter) — the modularity wall.
- **Zero-entities at the HTTP boundary**: controllers see DTOs only; domain entities never cross the controller.
- **Persistence via adapters** to Data Connect; domain entities carry zero external dependencies.
- **Supradomain grouping**: modules are grouped by business supradomain (business-operation, business-workflow, core-services, platform-services, role-services, support-services) for navigation; grouping does NOT create an import layer.

NOT part of the scope: pure architectural DDD, CQRS, event-sourcing, or a single mono-hexagon.
This variant is a **construction convention (spec)**, not a rule — but it is **the fixed architecture** of this backend, and every module/how-to/orchestrator builds against it.

## The build/audit order (fixed) — architecture → engineering → functionality

All construction and all audit runs in this strict order — never skipped, never reversed:

1. **Architecture** — structure-checker: placement + structure. Is each thing in the right folder
   (module → domain/application/infrastructure → ports)? Is it hexagonally shaped and under the right supradomain?
2. **Engineering** — connection-checker: wiring. Is every placed element connected to its declared
   dependencies (ports wired to adapters, use-cases wired to ports, controllers wired to use-cases)? No dangling reference.
3. **Functionality** — behavior-gate: the tests. Does it produce the expected results for given inputs?
   Only after architecture and engineering pass.

A rule-brick that fails at its step stops the pipeline; the fix pipeline re-runs the same order.

## The precondition chain (fixed) — conditions of entry, checked before any execution

No orchestrator and no how-to executes unless its **conditions of entry** hold. The chain:

```
instance exists (02-instance-pool) ──► module (scaffolded) ──► use-case ──► controller/endpoint ──► test
     required to:                      required to:          required to:     required to:     required to:
     create a module                   create a use-case     create endpoint  create a test    (nothing builds further)
```

Each how-to/orchestrator declares its `preconditions` explicitly, and the check verifies they
hold before writing anything. If a precondition fails, the how-to/orchestrator does NOT run.

## barrel

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `rules/canonical-files.md` | the whitelist (tech/library-owned paths, never a violation, ignored in audit) |
| Rule | `rules/dual-status.md` | recordStatus + workflowStatus orthogonal; immutable `canX()/x()` transitions |
| Rule | `rules/no-put.md` | only PATCH, never PUT |
| Rule | `rules/cross-module.md` | no direct import between modules |
| Rule | `rules/zero-entities.md` | DTO-only in controllers |
| Rule | `rules/domain-pure.md` | entities with zero external dependencies |
| Rule | `rules/crud-workflow-sets.md` | two use-case sets, own folders (core CRUD + lifecycle workflow) |
| Rule | `rules/domain-errors.md` | errors extend the shared utility base hierarchy |
| Rule | `rules/bilingual-swagger.md` | every swagger/dto/error message in en + es |
| Rule | `rules/master-detail-crud.md` | a principal entity with a detail: two entities, nested CRUD + **status-ownership** (each detail axis `independent` (default) or `inherited` — synchronized from the master, no own transitions/lifecycle) |
| How-To | `how-tos/how-to-create-module/` | scaffold a `modules/<supradomain>/<name>` skeleton + first files |
| How-To | `how-tos/how-to-populate-module/` | fill a module progressively, never over-add |
| How-To | `how-tos/how-to-create-entity/` | a domain entity (+ interfaces) that mirrors the DB |
| How-To | `how-tos/how-to-create-use-cases/` | the TWO use-case sets (core CRUD + lifecycle workflow) |
| How-To | `how-tos/how-to-create-domain-errors/` | domain errors extending the shared base + bilingual catalog |
| How-To | `how-tos/how-to-create-endpoint/` | a thin controller + DTO + bilingual swagger endpoint |
| How-To | `how-tos/how-to-create-ports-adapters/` | the boundary ports + Data Connect adapters |
| How-To | `how-tos/how-to-create-test/` | unit tests for BOTH use-case sets (core + lifecycle) |
| How-To | `how-tos/how-to-create-e2e-test/` | e2e HTTP behavior over a real Nest app (test/<module>.e2e-spec.ts + test/fixtures/ data home; frontend not involved; port overrides = deterministic) |
| How-To | `how-tos/how-to-document-module/` | English + bilingual `//en://es:` docs, error-catalog, swagger |
| Orchestrator | `orchestrators/orchestrate-create-principal-entity.md` | module → entity → 2 use-case sets → errors → ports/adapters → controller/swagger → tests → doc → build+boot, gated per step; Socratic + `--verify`; master-detail supports `--status-record` / `--status-workflow` (independent/inherited) |

## build-and-audit vs rules-and-specs

- `rules/` = ONLY the strict invariants (few, MUST, no exception). The architecture *shape*
  (hexagonal-modular scope above) is a **spec (how-to)**, not a rule.
- `how-tos/` = the construction conventions (this is where the "how" lives).
- `orchestrators/` = composite build plans that invoke how-tos in canonical order with bundled rules.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
