---
file: how-to-ds-token.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_DS_TOKEN
summary: Add ONE design token to its correct domain file, so a new visual value becomes a reusable,
---

# How-To — Add a Design-System Token (add one token to its domain)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Add ONE design token to its correct domain file, so a new visual value becomes a reusable,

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/how-tos/how-to-ds-token/how-to-ds-token.md
> Constructs: ONE design token added to its TIER + DOMAIN file under
> `src/shared/design/tokens/` (`--ds-<domain>-<role>-<modifier>`), following semantic naming
> (ds-tokens-only), tier placement + no-mixing (ds-tokens-domain-files), and contrast pairing.
> The token is the single source of that visual value (ds-tokens-only).
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step whenever a new visual value is needed by a component, layout or
> page.

## purpose
Add ONE design token to its correct domain file, so a new visual value becomes a reusable,
themeable, parametrizable token instead of a hardcoded literal.

## architecture (what to build)
```
src/shared/design/tokens/<tier>/<domain>.css   # append: --ds-<domain>-<role>-<modifier>: <value>;
```
Where `<tier>/<domain>` is the token's placement:
- **primitives/** → colors (`--ds-color-*`), gradients (`--ds-gradient-*`), typography
  (`--ds-font-*`/`--ds-text-*`), effects (`--ds-duration-*`/`--ds-ease-*`), shadows
  (`--ds-shadow-*`), spacing (`--ds-space-*`/`--ds-size-*`/`--ds-gap-*`). A color ALWAYS lands
  in `primitives/colors.css` (single source of truth).
- **composites/** → surfaces (borders/radii), status, forms, components (`composites/components/<element>.css`,
  one file per element), data-viz, design-mode.
No other file changes. The token is immediately available to all consumers via the barrel
(`tokens/index.css`).

## engineering (how it connects — at this level)
- The token name MUST be semantic (role, not value): `--ds-color-brand-primary`,
  `--ds-surface-card`, `--ds-status-success`, `--ds-duration-fast`. NEVER `--ds-brand-blue` /
  `--ds-surface-dark`. — MUST (ds-tokens-only)
- The token MUST be added to its OWN tier + domain file: color roles → primitives/colors.css
  (`--ds-color-brand-*`, `--ds-color-state-*`, `--ds-color-design-*`, `--ds-color-tooling-*`);
  transitions → primitives/gradients.css; animation → primitives/effects.css; spacing/sizing →
  primitives/spacing.css; surfaces/borders/radii → composites/surfaces.css; status/operation
  (danger, success, warning, error, info) → composites/status.css; forms → composites/forms.css;
  component slots → composites/components/<element>.css; design-tooling (FAB, inspector,
  overlays) → composites/design-mode.css. NEVER mix domains in one file. — MUST (ds-tokens-domain-files)
- A background/surface token MUST be paired with its foreground (`-on-` / `-fg`) counterpart in
  the SAME domain file; the pair MUST contrast (no light-on-light, no dark-on-dark). — MUST
- The token value MUST NOT be a hardcoded literal used ad-hoc elsewhere: once added, consumers
  use `var(--ds-…)`. — MUST (ds-tokens-only)
- The token MUST be added before any consumer uses it; a missing token is added here first. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- The design-system SKELETON exists (`src/shared/design/tokens/index.css` present). — MUST
- `--tier` is `primitives` or `composites`; `--domain` is one of the declared domains and the
  file exists. — MUST
- `--name` (kebab) and `--value` are provided; the token does NOT already exist. — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --tier <primitives|composites> --domain <domain> --name <kebab-token> --value <value>`.
   It appends the token to the domain file in the right tier (idempotent, non-destructive; FAILS
WRITE INFO:    if the token already exists or the tier/domain is unknown).
2. Verify: token present in `<tier>/<domain>.css`, NOT duplicated in another domain file.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies domain, name kebab, no duplicate, no cross-domain).
- `npm run build` RC=0.

## how it is invoked (orchestrator role)
This is the ENGINEERING step for a token; invoked by `orchestrate-create-design-system-element`
with a tokens scope, or directly to add a single token.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
