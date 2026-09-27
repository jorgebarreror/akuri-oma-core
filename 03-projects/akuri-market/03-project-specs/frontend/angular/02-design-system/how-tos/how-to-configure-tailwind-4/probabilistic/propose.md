# Proposer — how-to-configure-tailwind-4

Your job: PROPOSE the Tailwind CSS 4 wiring for `akuri-front`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (idempotent devDeps
merge + postcss.config.js + styles.css import).

## what to propose
- devDeps `tailwindcss@^4` + `@tailwindcss/postcss@^4`.
- `postcss.config.js` with `{ plugins: { "@tailwindcss/postcss": {} } }` at the workspace root.
- `@import "tailwindcss";` prepended to `src/styles.css` (plain CSS preserved).

## conditions of entry you must honor
- A bootstrapped workspace exists (angular.json + src/styles.css). If not → do NOT propose.
- Version band 4 only (matches tech-stack `frontend/tailwind-4.md`); system uses CSS (no SCSS).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.