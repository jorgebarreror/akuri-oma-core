# How-To — Adjust Layout (engineering: adjust the canonical layout when needed)

> File: 03-project-specs/frontend/angular/01-bootstrap/how-tos/how-to-adjust-layout/how-to-adjust-layout.md
> Constructs:an ADJUSTMENT to the canonical `src/core`, `src/modules`, `src/shared` layout — moving/
> adding/renaming a folder (or a page folder) when a page/feature needs it, keeping the
> canonical shape and the tsconfig aliases consistent.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle:the ADJUST step of the layout element. Runs when the base layout skeleton must change.

## purpose
Keep the canonical layout the SOLE source of folder truth while letting pages/features demand
additions (a new module group, a shared folder, a core singleton service...), applied
deterministically, without breaking aliases or the build.

## architecture (what to build — the adjustment)
- Add/move/rename a folder under `src/core`, `src/modules` or `src/shared` (with `.gitkeep`
  on empty leaves), per the source-layout rule.
- Keep `tsconfig.json` aliases (`@core/*`, `@modules/*`, `@shared/*`) consistent (add the
  missing aliases idempotently; rename/move → update only the affected imports, never guesses`.
- NEVER restructure `src/shared/design` nor `src/shared/api-sdk` here (they have their own
  how-tos/orchestrators per element.

## engineering (how it connects — at this level)
- The canonical shape (core/modules/shared) NEVER changes (source-layout rule). — MUST
- A new folder is added only when a page/feature needs it (cross-module / rule 10: nothing
  beyond scope; no speculative folders). — MUST
- Aliases stay consistent with the real folders (tsconfig paths match actual dirs). — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- A bootstrapped + laid-out workspace exists (src/core + src/modules + src/shared present). — MUST
- `--add` (path under core/modules/shared) or `--remove` is provided, valid, and within scope. — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --add <relpath>`.
   It creates the folder (+ `.gitkeep`), re-runs the alias merge (idempotent, non-destructive)。
2. Verify: folder present; tsconfig aliases consistent; build still OK..
3. `npm run build` (RC=0.

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance/scope, never guesses).
- `npm run build` RC=0..
- Behavior-gate (a page using the new folder) belongs to the page how-tos.

## how it is invoked (orchestrator role)
This is the ADJUST step of the layout element; invoked by `orchestrate-create-layout` (Phase B)
or directly when a page/feature needs a new canonical folder.