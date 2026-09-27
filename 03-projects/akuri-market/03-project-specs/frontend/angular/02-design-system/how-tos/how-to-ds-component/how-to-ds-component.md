---
file: how-to-ds-component.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_DS_COMPONENT
summary: Produce one reusable, token-driven, UNIVERSAL design-system component the pages and showcase
---

# How-To — Design-System Component (engineering: one ds component)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce one reusable, token-driven, UNIVERSAL design-system component the pages and showcase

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/how-tos/how-to-ds-component/how-to-ds-component.md
> Constructs: ONE real design-system component under `src/shared/design/components/<name>/` — a
> standalone + OnPush Angular component styled ONLY with design tokens + Tailwind utilities,
> using the `ds-` prefix (universal), and exported in `components/index.ts`. PHASE B ONLY
> (engineering).
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step of a single component element.

## purpose
Produce one reusable, token-driven, UNIVERSAL design-system component the pages and showcase
consume — no hardcoded styling, no product coupling.

## architecture (what to build — the engineering)
```
src/shared/design/components/<name>/
  <name>.component.ts    # standalone + OnPush; selector ds-<name>; styles via tokens + tailwind
```
and a `components/index.ts` barrel entry `export * from './<name>/<name>.component'`.

## engineering (how it connects — at this level)
- The component is standalone + OnPush, selector `ds-<name>` (ds-tokens-universal: no product
  prefix). — MUST
- Styling uses ONLY design tokens (`var(--ds-*)`) + Tailwind utilities; NO hardcoded
  color/spacing/typography/effect literals (ds-tokens-only). — MUST
- The component consumes tokens from their DOMAIN files; it MUST NOT mix domains or duplicate a
  token in another file (ds-tokens-domain-files). — MUST
- If the component needs a NEW visual value, that token is added FIRST via how-to-ds-token to its
  domain file; the component then consumes it. — MUST
- The component is exported in `components/index.ts` (barrel). — MUST
- Component-local token slots (variants) are declared in `composites/components/<element>.css`
  (ONE FILE PER ELEMENT) as `--ds-component-<name>-<slot>`, never hardcoded inline. — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- The design-system SKELETON exists (`src/shared/design/components/index.ts` present). — MUST
- `--component` (kebab) is valid and NOT already present under `components/`. — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --component <kebab>`.
   It creates the component file + barrel entry (idempotent, non-destructive).
2. Verify: component file present + barrel export present + selector `ds-<name>`.
3. Add any new token via how-to-ds-token BEFORE the component references it.
4. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + component name, never guesses).
- `npm run build` RC=0.
- Behavior-gate (the component rendering in the showcase) belongs to the showcase.

## how it is invoked (orchestrator role)
This is the ENGINEERING step of ONE component; invoked by `orchestrate-create-design-system-element`
with a component scope, or directly to add a single component.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
