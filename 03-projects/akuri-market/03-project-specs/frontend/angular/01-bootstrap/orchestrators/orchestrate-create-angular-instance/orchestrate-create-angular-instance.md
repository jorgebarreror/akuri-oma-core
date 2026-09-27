---
file: orchestrate-create-angular-instance.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: ORCHESTRATE_CREATE_ANGULAR_INSTANCE
summary: Produce a minimal, RUNNING Angular workspace (`akuri-front`) created with the Angular CLI, then
category: orchestrate-create-angular-instance
scope: the orchestrate-create-angular-instance specification
---

# Orchestrator — Create Angular Instance (bootstrap a working akuri-front)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a minimal, RUNNING Angular workspace (`akuri-front`) created with the Angular CLI, then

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/orchestrators/orchestrate-create-angular-instance/orchestrate-create-angular-instance.md
> Kind: orchestrator · Target: bootstrap a NEW working AkuriMarket-type Angular workspace in A3
> (the execution area), named `akuri-front`, with the minimum conditions to START building pages.
> Area: A2 declares · builds into A3 · Level: L4 (per-technology).
> Relation: PRECONDITION for every page/design/api-sdk build. Without a running instance,
> `how-to-create-page` cannot start (the chain `CLI → workspace → layout → design-system → api-sdk → page → build+boot` starts HERE).

## purpose
Produce a minimal, RUNNING Angular workspace (`akuri-front`) created with the Angular CLI, then
ADJUSTED to the canonical layout: `src/app/core`, `src/app/modules`, `src/app/shared` with
`api-sdk` (orval from akuri-back OpenAPI) and `design` (tokens, theme, system, components, fonts,
showcase). It is configured for Tailwind CSS 4 + plain CSS, and proves wiring with a build+boot
probe. It bootstraps the AREA-3 instance, NOT a feature. "Minimum conditions" = the instance
builds and boots, the canonical folders exist, the design-system + tailwind + api-sdk are wired,
one showcase proves the design system, and the CLI is verified present.

## preconditions (conditions of entry — ALL must hold, verified by deterministic/check.py at run time, or this does NOT run)
1. **CLI Verificado** — an Angular CLI is present and usable to scaffold. Verification (done by
   `deterministic/check.py` when you invoke this orchestrator):
   - `ng --version` (global) OR `./node_modules/.bin/ng --version` (repo-local) OR
     `npx --no-install @angular/cli --version`. At least one MUST resolve to a real binary that
     prints an Angular version.
   - If none resolves run the guarded setup: `npm i -D @angular/cli` (or `npx @angular/cli`). If you
     cannot guarantee a CLI, the orchestrator MUST NOT run (fail with the missing-tool reason).
2. **Target A3 area exists** — the monorepo (e.g. `akuri-market-monorepo/`) is present; `akuri-front/`
   will be created at its root. — MUST
3. **Not already bootstrapped** — the target does NOT already contain an `akuri-front/angular.json`
   (idempotence; if it exists, run the update/fix path instead). — MUST.
4. **Node + package manager available** — `node` and one package manager (npm preferred per
   akuri-front standalone, else pnpm) verified present. — MUST.
5. **Backend reachable** — akuri-back is bootable and its OpenAPI JSON is reachable
   (`http://localhost:3000/api-json`), because the api-sdk step generates from it. — MUST.
6. Scope agreed — the user named the instance (`akuri-front`) and the canonical layout to scaffold
   (or defaults per this spec). — MUST.

## CLI-verification contract (what `deterministic/check.py` asserts before ANY step runs)
- At least one of these resolves to an Angular binary that prints a version:
  - `ng --version`
  - `./node_modules/.bin/ng --version`
  - `npx --no-install @angular/cli --version`
- If none: the orchestrator prints `CLI-MISSING` and exits FAIL (1) — it does NOT scaffold with a
  missing or wrong tool. It MAY suggest `npm i -D @angular/cli` in its output.

## ordered invocation (each step gated; a precondition/step fail stops the pipeline)
| # | Step | How-To / action | Gate that must pass | Bundled rules |
|---|------|-----------------|--------------------|---------------|
| 1 | Verify CLI | `deterministic/check.py` CLI probe | CLI resolves to an Angular binary | canonical-files (tool, not renamed) |
| 2 | Bootstrap workspace | `ng new akuri-front --style=css --standalone --routing --skip-git` (+ npm baseline) | `akuri-front/angular.json` + `src/main.ts` present | canonical-files |
| 3 | Arrange layout | `how-to-layout-angular-instance` — `src/app/core` `src/app/modules` `src/app/shared` (+ `.gitkeep`), tsconfig paths `@core/@modules/@shared`, routes wiring | structure-checker (source-layout) | source-layout |
| 4 | Tailwind + CSS | `how-to-configure-tailwind-4` — `tailwindcss@4` + `@tailwindcss/postcss`, `postcss.config`, `@import "tailwindcss"` in `styles.css` | postcss + styles.css wired | styling-css-tailwind |
| 5 | Design system | `how-to-ds-create` — `shared/design/{tokens,theme,system,components,fonts}` + layout | design folders + tokens present | design-system-consumption |
| 6 | Showcase skeleton | `how-to-create-showcase` — showcase SKELETON (routes + shell + placeholder pages) inside `shared/design/showcase` | showcase routes build | design-system-consumption |
| 7 | Api-SDK | `how-to-create-api-sdk` — orval.config → generated client from akuri-back OpenAPI into `shared/api-sdk` | generated client present + build exit 0 | api-sdk-only-contact |
| 8 | Build + boot verify | `ng build` then a boot probe (dev server starts, / responds) | build exit 0 + boot probe | behavior (boot gate) |
| 9 | Preconditions doc | record the instance location/entry in `02-instance-pool/` (A2) | instance recorded | instance-pool |

Order of the global gates across every step is fixed: **architecture → engineering → functionality**;
in bootstrap, a working-build-and-boot IS the functionality gate.

## builder rule
Never patch a non-conforming bootstrap piecemeal. A failing step → fix the cause and re-run the
whole orchestrator (each step re-verifies its gate). If the target already exists and boots, run
the instance-update path, not this one.

## how-tos it may invoke
- `how-tos/how-to-init-angular-workspace` (the `ng new` step)
- `how-tos/how-to-layout-angular-instance` (the layout step)
- `how-tos/how-to-configure-tailwind-4` (the styling step)
- `how-tos/how-to-ds-create` (the design step)
- `how-tos/how-to-create-showcase` (the showcase step)
- `how-tos/how-to-create-api-sdk` (the api-sdk step)
- `how-tos/how-to-create-page` (the page step — NOT run at bootstrap, used by later orchestrators)

## socratic-negotiation (golden rule — abort on invalid/missing input)
Before assembling anything this orchestrator ASKS (accepts ONLY valid options, else ABORT exit 1):
- instance name (input, REQUIRED — kebab-case alphanumeric; the program declares which instance, the system never guesses).
- style (valid: `css` only — the system uses CSS; ANY other value → ABORT).
- backend OpenAPI base URL for the api-sdk (input, REQUIRED — a reachable http(s) URL; the program
  declares it each time; unreachable → ABORT with `BACKEND-UNREACHABLE`).
- target root (valid: the monorepo root path). After gathering, the sufficiency test is
  `deterministic/check.py --gather <name> <style> <url>` → exit 0 only if all valid.

## deterministic gate
- run `deterministic/check.py <orchestrator.md>` — exit 0 PASS / 1 FAIL (doc conformance).
- run `deterministic/check.py <orchestrator.md> --check-doc` — pure-doc conformance, no CLI probe
  (used by the global audit run).
- When invoked to build, the same check.py DOES the real CLI probe + validates the gathered inputs
  (Socratic sufficiency test). A checker that is silent when conditions are missing is
  NON-CONFORMANT and fails.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
