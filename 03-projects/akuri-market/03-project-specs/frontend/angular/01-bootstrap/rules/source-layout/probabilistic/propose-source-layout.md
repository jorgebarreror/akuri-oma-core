# Proposer — source-layout (canonical folders)

Propose a rule: the canonical folder layout of `akuri-front` is fixed; every source artifact MUST
live in exactly one canonical folder. Angular CLI standalone workspaces nest source under
`src/app/`, so the canonical prefixes are:
- `src/app/core/` (app-level singletons: config, http interceptor, auth/guard, api base URL).
- `src/app/modules/` (feature pages, one folder per feature, lazy routes).
- `src/app/shared/api-sdk/` (the ONLY backend contact; orval config + generated/ + index.ts).
- `src/app/shared/design/` with `tokens/` (one file per domain + index.css barrel), `theme.css`
  (Tailwind-4 @theme), `system/` (runtime mechanisms), `fonts/`, `components/` (standalone OnPush
  design components + layout primitives), and `showcase/` (example gallery, inside design).
- `src/app/shared/layouts/` (app shells consumed by the application layout).
- Empty architecture folders carry `.gitkeep`; adjustments go through `how-to-adjust-layout`.
- tsconfig aliases (`@core/*` → `src/app/core/*`, `@modules/*` → `src/app/modules/*`,
  `@shared/*` → `src/app/shared/*`) match the real folders.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(source-layout/canonical), its gate (structure-checker, audit), and NO placeholders.

Gate: `deterministic/check-source-layout.py <rule.md>` exit 0 PASS / 1 FAIL.