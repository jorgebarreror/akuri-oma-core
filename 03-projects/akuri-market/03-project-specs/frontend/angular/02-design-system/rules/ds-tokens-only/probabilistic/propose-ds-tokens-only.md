---
file: propose-ds-tokens-only.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_DS_TOKENS_ONLY
summary: Propose a rule: the design system and every surface consuming it are styled EXCLUSIVELY through
category: probabilistic
scope: the probabilistic specification
---

# Proposer — ds-tokens-only

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: the design system and every surface consuming it are styled EXCLUSIVELY through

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

WRITE INFO: Propose a rule: the design system and every surface consuming it are styled EXCLUSIVELY through
design tokens. No hardcoded visual value:

- Colors MUST come from `var(--ds-*)`; raw hex/rgb/hsl/oklch literals in CSS or inline styles
  are forbidden in components, pages, layouts, showcase.
- Spacing, sizing, radii, borders MUST use `--ds-space-*`, `--ds-radius-*`, `--ds-size-*`;
  magic numbers are forbidden.
- Typography MUST use `--ds-font-*` / `--ds-text-*`; no literal font declarations.
- Durations/easing MUST use `--ds-duration-*` / `--ds-ease-*`; no raw transition values.
- A missing token is added to its domain file FIRST (ds-tokens-domain-files), then used.
- Token NAMES are semantic (role), not literal (value): `--ds-color-brand-primary` not
  `--color-brand-blue`. The name is stable across themes/projects; only the value changes.

Why: hardcoded styling defeats theming (light/dark), rebranding, and cross-project reuse. Tokens
are the single source of the look & feel. The rule MUST contain a `> File:` header, a MUST
statement, its canonical keyword (ds-tokens-only/tokens), its gate (connection-checker, audit),
and NO placeholders. Gate: `deterministic/check-ds-tokens-only.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
