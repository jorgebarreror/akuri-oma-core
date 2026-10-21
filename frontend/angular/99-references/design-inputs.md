---
file: design-inputs.md
doc-type: SPEC
level: L3
area: A2
position: 2
title: DESIGN_INPUTS
summary: The technology-agnostic design inputs (interchangeable design systems, look &
  feel templates, archetypes) and the 56-token semantic contract that bridges them to any
  technology implementation, referenced (never duplicated).
category: references
scope: design inputs consumed by every technology pack (Angular, Next, Flutter).
---

# DESIGN_INPUTS — the agnostic side of the bridge

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: where the design inputs live and how a technology implementation consumes them.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC. One source serves Angular, Next, Flutter.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH (design is input, implementation downstream).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SWAPPABLE_SKIN.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > structure (OMA) ⊥ skin (DS tokens) ⊥ data (mock)

## Where the inputs live (referenced, not copied)

| Input | Source (source of truth) | What it is |
|---|---|---|
| **Design systems** | `akuri-design/design-systems/<id>/` | ~130 interchangeable systems; each a **56-token semantic contract** (`--bg --fg --accent --surface --muted --border --text-* --space-* …`), no hardcoded values |
| **Look & feel templates** | `akuri-design/design-templates/<id>/` | ~100 high-fidelity `index.html` starters (dashboard, saas-landing, kanban, mobile-app, pricing-page, dcf-valuation, …) |
| **Flow (idea → artifacts)** | `akuri-design/skills/` | `akuri-socratic-design` (brief/blueprint) → look & feel → `akuri-oma-page` / `akuri-oma-wrap` (convert any HTML to OMA, no redesign) with gates |
| **Archetypes** | A2 `03-projects/*/03-project-specs` (`05-solution-templates`) | listado / crud / formulario / dashboard… |

## The bridge: the token contract

The **semantic tokens** are the interface between the design input and any implementation:

```
design input (tokens)  ──►  Angular: map to --ds-* + Tailwind @theme
                       ──►  Next:    map to its CSS variables
                       ──►  Flutter: map to ThemeData
```

Because the contract is the same, the **same design system** works everywhere, and switching
DS/theme = re-binding tokens, never editing components (see `token-contract`).

## How the Angular pack consumes them

1. Choose/author a design input in `akuri-design` (a DS + a look & feel).
2. Implement it **once** in the Angular DS (`02-mechanisms/design/design-system/`): tokens →
   `tokens/`, `theme.css` (`@theme`), `ds-*` components. This IS the Angular implementation.
3. A new instance copies `instance-boilerplate/` and consumes that DS.

## Rules

1. Never duplicate an agnostic input inside a technology pack; **reference** it.
2. The token contract is the only coupling between design and implementation.
3. Design (skin) and structure (OMA spine) are independent; the gate protects the reskin.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the inputs hold when a DS can be swapped by re-binding tokens and no technology
pack re-declares the agnostic design.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
