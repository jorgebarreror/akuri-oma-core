---
file: propose-ds-tokens-domain-files.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DS_TOKENS_DOMAIN_FILES
summary: Propose a rule: design tokens are organized by DOMAIN in a TWO-TIER layout under the tokens
category: probabilistic
scope: the probabilistic specification
---

# Proposer — ds-tokens-domain-files

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: design tokens are organized by DOMAIN in a TWO-TIER layout under the tokens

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

WRITE INFO: Propose a rule: design tokens are organized by DOMAIN in a TWO-TIER layout under the tokens
directory. No monolithic token file:

- Tier 1 PRIMITIVES (`tokens/primitives/`) — what EXISTS: `colors.css` (single source of every
  color: anchors + 50–950 oklab scales, `--ds-color-<categoría>-<uso>[-<tonalidad>]`, categorías
  brand/design/state/tooling), `gradients.css` (`--ds-gradient-<from>-to-<to>`), `typography.css`,
  `effects.css`, `shadows.css`, `spacing.css`.
- Tier 2 COMPOSITES (`tokens/composites/`) — how the UI uses the primitives: `surfaces.css`
  (borders/radii), `status.css` (success/warning/danger/info/neutral), `forms.css`, `components/`
  (ONE FILE PER ELEMENT: button/card/input/badge/...), `data-viz.css`, `design-mode.css`.
- Layer rule: a primitive NEVER references a composite; composites reference downward only. A
  color literal NEVER appears outside `primitives/colors.css` (gate `tools/check-colors.mjs`).
- No domain mixing: each domain file contains ONLY its own tokens (brand never mixed with
  effects/status; status/operation never mixed with brand/surfaces; etc.).
- Each token lives in exactly ONE domain, named `--ds-<domain>-<role>-<modifier>`, semantic
  (ds-tokens-only). Role names are roles (primary/secondary/accent/contrast/neutral), never
  literal colors (blue/gray/dark/light).
- Contrast pairing: every background token is paired with its foreground (`*-on-*` / `*-fg`)
  counterpart; the pair MUST contrast (no light-on-light, no dark-on-dark).

Why: the two-tier domain layout keeps the token set navigable, parametrizable per concern,
exportable to other projects (a project adopts only the domains it needs), and enforces a strict
layer rule (primitives never depend on composites). The rule MUST contain a `> File:` header, a
MUST statement, its canonical keyword (ds-tokens-domain-files/domain/tokens), its gate
(structure-checker, audit), and NO placeholders. Gate:
`deterministic/check-ds-tokens-domain-files.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
