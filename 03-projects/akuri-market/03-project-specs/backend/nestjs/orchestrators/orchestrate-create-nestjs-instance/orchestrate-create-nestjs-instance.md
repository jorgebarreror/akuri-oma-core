---
file: orchestrate-create-nestjs-instance.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_NESTJS_INSTANCE
summary: Produce a minimal, RUNNING NestJS backend instance (project skeleton + core + dependencies +
category: orchestrate-create-nestjs-instance
scope: the orchestrate-create-nestjs-instance specification
---

# Orchestrator — Create NestJS Instance (bootstrap a working backend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a minimal, RUNNING NestJS backend instance (project skeleton + core + dependencies +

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

WRITE INFO: > File: 03-project-specs/backend/nestjs/orchestrators/orchestrate-create-nestjs-instance/orchestrate-create-nestjs-instance.md
> Kind: orchestrator · Target: bootstrap a NEW working AkuriMarket-type NestJS backend in A3
> (the execution area), with the minimum conditions to START building modules in it.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).
> Relation: this is the PRECONDITION for every module/entity/use-case build. Without a running
> instance, `orchestrate-create-principal-entity` cannot start (its own precondition chain
> `instance → module → use-case → endpoint → test` starts HERE).

## purpose
Produce a minimal, RUNNING NestJS backend instance (project skeleton + core + dependencies +
module wiring + a health/buildable state) so that modules can be scaffolded into it with the ORMA
build how-tos. It bootstraps the AREA-3 instance, NOT a feature. "Minimum conditions" = the instance
builds and boots, the supradomain folder convention exists, one placeholder module proves wiring,
and the CLI is verified present.

## preconditions (conditions of entry — ALL must hold, verified by deterministic/check.py at run time, or this does NOT run)
1. **CLI Verificado** — a Nest CLI is present and usable to scaffold. Verification (done by
   `deterministic/check.py` when you invoke this orchestrator):
   - `@nestjs/cli` reachable, either globally (`nest --version`), OR in the target repo
     (`node_modules/.bin/nest --version`, or `./node_modules/.bin/nest`), OR via `npx --no-install
     @nestjs/cli`. At least one MUST resolve to a real binary that prints a Nest version.
   - If none resolves run the guarded setup: `npm i -D @nestjs/cli` (or `npx @nestjs/cli`). If you
     cannot guarantee a CLI, the orchestrator MUST NOT run (fail with the missing-tool reason).
2. **Target A3 area exists** — the repo (e.g. `akuri-market-backend/` or a fresh one) is present or will be created by step 1. — MUST
3. **Not already bootstrapped** — the target does NOT already contain a `src/main.ts` Nest entry (idempotence; if it exists, run the update/fix path instead). — MUST.
4. **Node + pnpm/npm available** — `node`, and one package manager (`pnpm` preferred per monorepo, else npm), verified present. — MUST.
5. Scope agreed — the user named the instance/supradomain conventions to scaffold (or defaults per the instance-pool 02). — MUST.

## CLI-verification contract (what `deterministic/check.py` asserts before ANY step runs)
- At least one of these resolves to a Nest binary that prints a version:
  - `nest --version`
  - `./node_modules/.bin/nest --version`
  - `npx --no-install @nestjs/cli --version`
- If none: the orchestrator prints `CLI-MISSING` and exits FAIL (1) — it does NOT scaffold with a
  missing or wrong tool. It MAY suggest `npm i -D @nestjs/cli` in its output.

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To / action | Gate that must pass | Bundled rules |
|---|------|-----------------|--------------------|---------------|
| 1 | Verify CLI | `deterministic/check.py` CLI probe | CLI resolves to a Nest binary | canonical-files (tool, not renamed) |
| 2 | Init repo | `npm init -y` / `pnpm init` in target (or use `nest new` for a fresh project) | package.json present | canonical-files |
| 3 | Install core | `npm i @nestjs/core @nestjs/common @nestjs/platform-express reflect-metadata rxjs` (+ config, swagger) | deps present in package.json | canonical-files |
| 4 | Scaffold entry | `src/main.ts` (bootstrap) + `src/app.module.ts` + `src/core/` `src/shared/` `src/modules/` | structure-checker (source-layout) | source-layout |
| 5 | Arrange supradomains | create `modules/<supradomain>/` skeleton + `README.md` (barrel) | folders present per 02-instance-pool | module-structure (grouping) |
| 6 | Placeholder health | a minimal `core/health/` (health.module + controller) proving wiring | structure + connection | source-layout (health = core, per `00-manifest/source-layout.md`), module-structure |
| 7 | Build + boot verify | `nest build` then a boot check (server starts, health responds) | build exit 0 + boot probe | behavior (boot gate) |
| 8 | Preconditions doc | record the instance location/entry in `02-instance-pool/` (A2) | instance recorded | instance-pool |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**;
in bootstrap, a working-build-and-boot IS the functionality gate.

## builder rule
Never patch a non-conforming bootstrap piecemeal. A failing step → fix the cause and re-run the
whole orchestrator (each step re-verifies its gate). If the target already exists and boots, run
the instance-update path, not this one.

## how-tos it may invoke
- `how-tos/how-to-create-module` (for the placeholder) — but the instance bootstrap itself is
  orchestrated here; it is the first orchestrator of the backend stack.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
