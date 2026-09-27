# How-To — Configure Tailwind CSS 4 (PostCSS + CSS)

> File: 03-project-specs/frontend/angular/02-design-system/how-tos/how-to-configure-tailwind-4/how-to-configure-tailwind-4.md
> Constructs: the Tailwind CSS 4 wiring of `akuri-front` — `tailwindcss@^4` + `@tailwindcss/postcss`
> installed, `postcss.config.js` with the plugin, and `@import "tailwindcss";` at the top of
> `src/styles.css`. The system uses plain CSS; Tailwind 4 is the utility layer.
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: STEP 4 of `orchestrate-create-angular-instance`.

## purpose
Produce the styling baseline of the instance so that design-system tokens and pages can use
Tailwind utilities. Angular's application builder (`@angular/build:application`) auto-detects a
`postcss.config.js` at the project root.

## architecture (what to build)
```
akuri-front/
  postcss.config.js     # plugins: { '@tailwindcss/postcss': {} }
  package.json          # + tailwindcss@^4, @tailwindcss/postcss@^4 (devDeps)
  src/
    styles.css          # first line: @import "tailwindcss";
```

## engineering (how it connects — at this level)
- Tailwind 4 is PostCSS-based (no `tailwind.config.js` needed — v4 is config-less by default;
  design tokens are CSS-first via `@theme` in the design-system stylesheet). — MUST
- `src/styles.css` keeps plain CSS; Tailwind is imported, NOT a SCSS/LESS alternative. — MUST
- Version band 4 (`tailwindcss@^4`) matches the L3 tech-stack `frontend/tailwind-4.md`. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- A bootstrapped workspace exists (angular.json + src/main.ts + src/styles.css). — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell>`.
   It adds the devDeps (`tailwindcss@^4`, `@tailwindcss/postcss@^4`) to package.json and, unless
   `--offline`, runs `npm install`; then it writes `postcss.config.js` and prepends
   `@import "tailwindcss";` to `src/styles.css` (idempotent).
2. Verify: postcss.config.js present, styles.css starts with the import, deps in package.json.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies root/instance, never guesses).
- `npm run build` RC=0.
- Behavior-gate is NOT this how-to.

## how it is invoked (orchestrator role)
This is the "configure tailwind" STEP of `orchestrate-create-angular-instance`.