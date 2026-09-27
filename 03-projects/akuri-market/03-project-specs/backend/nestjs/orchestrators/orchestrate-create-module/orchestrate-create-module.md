---
file: orchestrate-create-module.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_MODULE
summary: Create one OMA module (`.module.ts` + hexagonal skeleton) under the correct supradomain in a
category: orchestrate-create-module
scope: the orchestrate-create-module specification
---

# Orchestrator — Create Module

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Create one OMA module (`.module.ts` + hexagonal skeleton) under the correct supradomain in a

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/orchestrators/orchestrate-create-module/orchestrate-create-module.md
> Kind: orchestrator · Target: create a single OMA NestJS module in A3, with a verifiable target
> instance + module name, scaffolded and minimally populated (never a dead/non-compiling shell).
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).

## purpose
Create one OMA module (`.module.ts` + hexagonal skeleton) under the correct supradomain in a
**concretely identified** target instance, and populate it with the **minimum needed** so it
compiles and is not a dead/non-functional shell. The module is then ready to be built out with
entities/use-cases/endpoints (which REQUIRE the module to exist: precondition chain
`instance → module → use-case → …`).

## Socratic negotiation (the conditions of entry are ASKED, not assumed)

The orchestrator is a **Socratic agent**: BEFORE creating anything it solicits the required
conditions of entry from the user, then tests whether they are SUFFICIENT. It only proceeds if
all are valid; otherwise it ABORTS. It never invents or assumes an option.

The questions asked and the ONLY acceptable answers:
- **`--instance`** — ASKED. Accepts ONLY a known, resolvable, bootable instance. Current valid
  set: `akuri-back` (sandbox), `akuri-market-backend`. Any other value (or a missing one) → **ABORT**.
- **`--module-name`** — ASKED. Accepts ONLY kebab-case, non-existent at `src/modules/<supragroup>/<name>/`.
  Any other value → **ABORT**.
- **`--supradomain`** — ASKED. Accepts ONLY one of the 9 real supradomains. Any other → **ABORT**.
- **`--principal-entity`** — OPTIONAL (only if a CRUD principal entity is requested). If provided it
  must be a valid entity name; otherwise the module is created minimal (scaffold).

**Sufficiency test:** with the gathered answers, run `deterministic/check.py <orchestrator.md>`
with those exact flags. If it exits 0 the answers were sufficient → proceed with the ordered
invocation. If it exits 1 (missing/unknown instance, non-kebab or duplicate module name, invalid
supradomain, CLI-MISSING) → **ABORT**; do NOT scaffold with incomplete/invalid input.

## unique identification (INEQUÍVOCA) — the two required identities
Every invocation MUST name exactly these two, and `deterministic/check.py` verifies them at run time:
- **`--instance`** — the NestJS instance (A3) where the module is created. It is ONE of the
  declared instances from the instance-pool, resolved to a REAL path that must exist and be
  bootable (contain `src/main.ts`). Known instances: `akuri-back` (sandbox) and
  `akuri-market-backend`. A value that is not a known/resolvable instance → FAIL.
- **`--module-name`** — the kebab-case module name. Must NOT already exist at
  `src/modules/<supradomain>/<name>/`. A name that is not kebab-case, or already present → FAIL.

## preconditions (conditions of entry — ALL must hold, verified at run time, or this does NOT run)
1. **Instance verified** — `--instance` resolves to a real A3 path that exists and is bootable
   (has `src/main.ts`). — MUST (failure → FAIL, does not run).
2. **Module name verified** — `--module-name` is kebab-case and does NOT already exist at
   `src/modules/<supradomain>/<name>/`. — MUST (failure → FAIL, does not run).
3. **CLI verified** — a Nest CLI resolves (global / local / npx) so a module/controller is generated
   deterministically; absent → FAIL with CLI-MISSING. — MUST.
4. **Supradomain valid** — ONE of the 9 real supradomains: `core-services`, `support-services`,
   `business-domains`, `business-operation`, `business-workflow`, `platform-services`,
   `role-services`, `business-gap`, `business-intelligence`. — MUST.
5. **Scope agreed** — the module maps to a declared feature/functionality (rule 10). The module is
   created MINIMAL and never over-populated. — MUST.

## minimum population (so it compiles and is not dead) — two modes, entity NOT required by default
A module created by this orchestrator is never a dead shell. It is populated with the minimum
that COMPILES:
- **Mode scaffold (default)**: `.module.ts` + hexagonal skeleton folders + **one minimal controller**
  returning a fixed success payload (`{ ok: true }`), registered in the module. This compiles and
  boots (verified by build+boot). No entity needed.
- **Mode with-principal-entity (optional `--principal-entity <Entity>`)**: additionally populate
  entity + use-case + port + adapter + CRUD endpoint so the module is truly functional, invoking
  `how-tos/how-to-create-entity` (and the entity-use-case-port chain). Use when the module's declared
  feature is a CRUD principal entity.

> Why NOT require the entity by default: the minimum to compile+have one endpoint is `.module.ts` +
> one controller (no entity). "Dead/error architecture" happens from a wrongly-wired module (a broken
> import or an unregistered dependency), NOT from the scaffold — the checker's build gate catches
> exactly that. The entity is a later functional stage.

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step / action | Gate that must pass | Bundled rules |
|---|---------------|--------------------|---------------|
| 1 | Resolve & verify instance | `deterministic/check.py --instance <name>` → resolves to a REAL bootable A3 path | canonical-files, instance-pool |
| 2 | Verify module name | `--module-name` kebab + not exists at `src/modules/<supradomain>/<name>` | naming, module-structure |
| 3 | CLI probe | `deterministic/check.py` CLI probe | canonical-files (tool) |
| 4 | Scaffold skeleton | `how-tos/how-to-create-module`: `deterministic/build.py` → folders + `.gitkeep` + `<name>.module.ts` + controller | module-structure, naming |
| 5 | Population (scaffold OR principal-entity) | controller wired → compile; (entity mode) entity+use-case+port wired → compile | rule 10, dual-status (entity mode) |
| 6 | **Verify the result (complete skeleton)** | `deterministic/check.py --verify --instance <name> --module-name <name> --supradomain <group>` → module has the full skeleton (.gitkeep in every leaf dir) + module.ts + controller + wiring | module-structure, naming, canonical-files |
| 7 | Build + boot verify | `nest build` RC=0 + boot probe (módulo responde) | behavior (build/boot gate) |
| 8 | Record in instance-pool | register the module in A2 `02-instance-pool/<instance>.md` | instance-pool |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**;
for a module creation, a clean compile + boot (functionality) IS the final gate that proves it is not dead.

## builder rule
Never patch a non-conforming module piecemeal. A failing step (esp. build/boot) → fix the wiring and
re-run the whole orchestrator; each step re-verifies its gate. If the module already exists and boots,
run the populate/update path, not this one.

## how-tos it invokes
- `how-tos/how-to-create-module` (scaffold skeleton).
- `how-tos/how-to-create-entity` + the use-case/port chain (mode with-principal-entity).
- `how-tos/how-to-create-endpoint` (wiring the minimal/CRUD controller).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
