---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: DESIGN_SYSTEM
summary: >-
  en: The embedded Akuri-OMA design system for Next.js — token tiers (primitives
  + composites), the ds-* primitives and the ux layer, all token-driven and swappable.
---

# design-system (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: the embedded design system. The look is a group of token files; the
components read meaning, never literals; switching DS or theme = re-binding tokens.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next, React (TSX).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EMBEDDED_DS; ARCH_PATTERN=LAYERED_DS (ux over primitives).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TOKEN_DRIVEN; DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the DS is embedded in the instance, in two parts:

## Pieces

| Piece | Path | Role |
|---|---|---|
| Tokens | `design/tokens/` | primitives (`colors`, `spacing`, `typography`) + composites (`surfaces`, `status`) |
| Theme | `design/theme.css` | imports the whole token set; `[data-theme-mode="dark"]` flips it |
| Primitives | `design/components/` | `DsContainer` · `DsButton` · `DsCard` · `DsBadge` · `DsBanner` · `DsField` · `DsNav` |
| Design tools (FAB) | `design/components/actions/DsFab.tsx` + `design/system/FabProvider.tsx` | floating button + inspector panel (theme · design mode · plane · levels · globals), the twin of Angular's `ds-fab` |
| System | `design/system/` | `ThemeProvider`/`useTheme`, `FabProvider`/`useFab`, the container kinds |
| Barrel | `design/index.ts` | the DS imports from here |
| UX layer | `ux/` | `PageTitle` · `PageActions` · `KpiGrid` · `DataTableCard` · `ErrorBanner` · `FilterBar` |
| Gate | `tools/check-design-system.py` | components export; tokens only |

WRITE RULE: a component carries NO literal color or measure; it reads `--ds-*` /
`--color-*` tokens only. A raw color appears only in `tokens/primitives/colors.css`.
— MUST NOT

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the DS holds when `check-design-system` returns PASS.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
