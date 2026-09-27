---
file: how-to-ds-layout.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: HOW_TO_DS_LAYOUT
summary: Produce ONE outside-in layout primitive the design system provides and pages compose. Pages
---

# How-To — Design-System Layout Primitive (outside-in structural element)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Produce ONE outside-in layout primitive the design system provides and pages compose. Pages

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/how-tos/how-to-ds-layout/how-to-ds-layout.md
> Constructs: ONE design-system layout PRIMITIVE under `src/shared/design/components/layout/` —
> the layout CATEGORY inside components — one of `ds-layout`, `ds-container`
> (header/body/footer/aside), `ds-row`, `ds-section`, or `ds-subsection`. It is a reusable,
> parametrizable primitive carrying NO page-specific logic (ds-layout-modular). PHASE B ONLY
> (engineering).
> This how-to is a **CONSTRUCTOR**: probabilistic description + deterministic builder
> (`deterministic/build.py`).
> Lifecycle: the ENGINEERING step of a layout primitive; invoked before a page consumes it.

## purpose
Produce ONE outside-in layout primitive the design system provides and pages compose. Pages
decide the POSITION; the primitive supplies the structure, styled only with tokens.

## architecture (what to build — the engineering)
```
src/shared/design/components/layout/ds-<primitive>.ts   # standalone OnPush, selector ds-<primitive>,
                                                        # template <ng-content/>, token-based structural styles
```
and a `components/layout/index.ts` barrel entry.

## engineering (how it connects — at this level)
- The primitive is standalone + OnPush, selector `ds-<primitive>` (universal prefix, no product
  name). — MUST
- The primitive MUST carry NO page-specific logic: it is a pure structural element (outside-in
  composition). The page decides position and ordering (ds-layout-modular). — MUST
- Styling uses ONLY design tokens (`var(--ds-*)`) + Tailwind utilities; NO hardcoded
  spacing/color/sizing literals (ds-tokens-only). Spacing uses `--ds-space-*` / `--ds-gap-*`
  (primitives/spacing.css); surfaces use `--ds-surface-*` (surfaces domain); never mixed. — MUST
- The container primitive MUST support the `header` / `body` / `footer` / `aside` roles as a
  parametrizable role input. — MUST
- The section primitive MUST support optional `subsection` children (subsections are optional;
  a section with few elements does NOT need them). — MUST
- The primitive is exported in `components/layout/index.ts` (category barrel), which the root
  `components/index.ts` re-exports. — MUST
- If a new visual value is needed, add the token FIRST via how-to-ds-token, then consume it.
  — MUST

## preconditions (conditions of entry — ALL must hold or this does NOT run)
- The design-system SKELETON exists (`src/shared/design/components/layout/index.ts` present). — MUST
- `--primitive` (kebab, one of `layout`|`container`|`row`|`section`|`subsection`) is valid and NOT
  already present under `components/layout/`. — MUST
- `--role` (for container: `header`|`body`|`footer`|`aside`) provided when applicable. — MUST
- `--root` / `--instance` / `--app-root` known and valid: the instance and its app-shell
  (where core/modules/shared and app.routes.ts live, e.g. `src/app`) are INPUT DATA decided by
  the orchestrator — a how-to never assumes an instance or its internal layout. — MUST

## steps
1. Run the deterministic builder: `python3 deterministic/build.py --root <monorepo> --instance <name> --app-root <app-shell> --primitive <kind> --role <role>   # --role REQUIRED for container`.
   It creates the primitive file + barrel entry (idempotent, non-destructive).
2. Verify: primitive file present + barrel export present + selector `ds-<primitive>`.
3. `npm run build` (RC=0).

## gate (engineering gate)
- The deterministic builder exits 0 (verifies skeleton + primitive kind + role, never guesses).
- `npm run build` RC=0.
- Behavior-gate (the primitive rendering in a page/showcase) belongs to the page/showcase.

## how it is invoked (orchestrator role)
This is the ENGINEERING step of a layout primitive; invoked by
`orchestrate-create-design-system-element` with a layout scope, or directly to add a primitive.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
