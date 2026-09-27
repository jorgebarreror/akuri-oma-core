---
file: how-to-init-angular-workspace.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_INIT_ANGULAR_WORKSPACE
summary: Produce a working Angular workspace skeleton (`akuri-front/`) using the real Angular CLI, with the
---

# How-To — Init Angular Workspace (ng new akuri-front)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce a working Angular workspace skeleton (`akuri-front/`) using the real Angular CLI, with the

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/how-tos/how-to-init-angular-workspace/how-to-init-angular-workspace.md
> Constructs: `akuri-front/` — the Angular workspace root created by the Angular CLI (angular.json,
> package.json, src/main.ts) with CSS as the style preprocessor (the system uses CSS).
> This how-to is a **CONSTRUCTOR**: it carries BOTH methods of L1 rule 9 — the probabilistic
> description and the deterministic builder (`deterministic/build.py`) that runs `ng new` the same
> way every time.
> Lifecycle: this is STEP 2 of `orchestrate-create-angular-instance`, after the CLI probe.

## purpose
Produce a working Angular workspace skeleton (`akuri-front/`) using the real Angular CLI, with the
canonical invocation: `ng new akuri-front --style=css --standalone --routing --skip-git`. The
result compiles before any further adjustment.

## architecture (what to build — the skeleton)
```
akuri-front/
  angular.json          (CLI-created workspace/project config)
  package.json          (CLI-created; @angular/cli + @angular/core dev/deps)
  tsconfig.json / tsconfig.app.json / tsconfig.spec.json
  src/
    main.ts             (bootstrap)
    app/                (app.component + app.routes + app.config, CLI-created)
    styles.css          (global styles — CSS, later: @import "tailwindcss")
    index.html          (CLI-created; <app-root>)
```

## engineering (how it connects — at this level)
- The workspace is STANDALONE at the monorepo root (npm-based, like `akuri-back`); it is NOT a
  project inside `AkuriMarket-platform`. — MUST
- Style is `css` (plain CSS), standalone components, routing pre-wired (`app.routes.ts`). — MUST
- `--skip-git` (the monorepo owns git). — MUST
- Package manager npm (standalone workspace, consistent with akuri-back). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- An Angular CLI resolves (global / repo-local / `npx --no-install @angular/cli`). — MUST
- The monorepo root exists and `akuri-front/` does NOT yet exist (idempotence). — MUST
- `--instance` (default `akuri-front`) is valid kebab-case. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name>`.
   It runs `ng new <name> --style=css --standalone --routing --skip-git --package-manager=npm`
   in the root, idempotent (exits PASS if already present) and non-destructive.
2. Verify the result against the skeleton above (angular.json + src/main.ts + styles.css present).
3. `npm run build` (RC=0) — the CLI-created app compiles before layout adjustment.

## gate (engineering gate)
- The deterministic builder exits 0 (it verifies CLI + root + instance name, never guesses).
- `npm run build` RC=0.
- Behavior-gate (pages/tests) is NOT this how-to; it belongs to later how-tos.

## how it is invoked (orchestrator role)
This is the "init workspace" STEP of `orchestrate-create-angular-instance`. The orchestrator is a
SEQUENTIAL LIST of steps; THIS how-to is the step that runs the CLI. The orchestrator asks the
Socratic conditions of entry, then invokes this how-to (the builder).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
