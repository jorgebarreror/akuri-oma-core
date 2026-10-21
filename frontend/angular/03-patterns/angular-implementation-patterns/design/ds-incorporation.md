---
file: ds-incorporation.md
doc-type: PATTERN
level: L3
area: A2
position: 2
title: DS_INCORPORATION
summary: How the design system is incorporated into a page — only after the architecture
  is structured, and non-invasive by default at the container/section level (0 padding,
  0 margin, 0 surface); styling is opted in locally per container/section.
category: design
---

# DS_INCORPORATION — how the design system enters a page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the design system is applied to a page without altering the original design.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide; the DS implements it).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NON_INVASIVE_TOKENS (governs globally, alters locally only when asked).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEUTRAL_PRIMITIVE; DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Level L3 · Governs how the DS is applied · Type: norm

> **La arquitectura primero; el design system después. A nivel de contenedores y
> secciones el DS es NO invasivo por defecto (0 padding · 0 margin · 0 surface · 0
> elemento que altere el diseño); el estilo se configura luego, local y opcionalmente.**

## Why this order

The design system can only be incorporated **once the architecture is already worked and
formally structured**: first the page is converted to our model (structure, spine,
sections, declaration), and only then is the DS applied. Applying the DS before the
structure exists would impose the DS on a shape that is not yet ours — and would alter
the original design.

## The DS governs at several levels

| Level | How it governs | Invasiveness |
|---|---|---|
| **Tokens** (colors, fonts, spacing scale, radius, shadow) | globally; every value is a token | global vocabulary, no per-element change |
| **Layout primitives** (`ds-container` kinds) | structure/position only | **neutral by default** |
| **Section / container** | nothing imposed | **0 padding · 0 margin · 0 surface** unless opted in |
| **Components** (`ds-button`, `ds-card`, `ds-input`, …) | opt-in per use | only where used |
| **Patterns** | opt-in per situation | only where chosen |

## The neutrality invariant (MUST)

At the **container and section** level, by default:

- **0 padding**, **0 margin**, **0 surface**, **0 element that alters the original design**.
- The primitive is a **structural role only**: it positions, it does not style.
- The **page canvas** stays neutral too; it is not a place to impose a surface.

Then, **independently**, each element is configured locally: a padding here, a surface
there, a border elsewhere — per container/section of the page. Nothing is inherited from
a “default look”.

## What this protects

This is the mechanism that **preserves the original design** in the convert/normalize
origins (O3/O4): the converted baseline reproduces the original because the DS adds
nothing on its own; every visual choice is an explicit, local opt-in.

Evidence: the primitive `ds-container` (`design-system/design/components/layout/ds-container.ts`)
declares its kinds as “STRUCTURAL ROLE ONLY” and (after this norm) is neutral by default
(`padded` is opt-in, default off).

## Out of scope / limits

- Which tokens/components exist is the DS's concern (`design-system.md`, `semantic-tokens.md`).
- Design/UX are fully decoupled from logic (`page-model`, `logic-layer`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the norm holds when the primitives add no padding/margin/surface by default
and every styling choice on a page is an explicit local opt-in.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
