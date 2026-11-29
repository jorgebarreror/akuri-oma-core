---
file: 01-creating-an-instance.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 2
title: PRINCIPLE_CREATING_AN_INSTANCE
summary: How a new Angular workspace is created with the Angular CLI and what the
  Akuri-OMA methodology adds on top (structure, Tailwind-4 CSS, i18n, api-sdk, design
  system, layouts), always in two phases — skeleton first, populate later.
---

# 01 — Creating an instance (from the CLI to Akuri-OMA)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how to start a brand-new Angular workspace and turn it into an Akuri-OMA instance.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=STANDALONE_WORKSPACE; ARCH_PATTERN=TWO_PHASE_CONSTRUCTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SKELETON_THEN_POPULATE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > From a bare Angular app to an Akuri-OMA instance

## The idea

We do not invent a framework. We start from a **plain Angular workspace** (created by the
official Angular CLI) and **add our methodology on top**. Everything the CLI gives is kept;
we only add the structure, the styling system, the i18n, the single backend contact and the
design system. This is *less invasive*: a newcomer who knows Angular already knows 90% of it.

## Step by step (why each step)

1. **Create the workspace with the CLI.** `ng new <name> --style=css --standalone --routing`.
   - `--style=css`: we use **plain CSS + Tailwind 4**, never SCSS/SASS/LESS (fewer moving
     parts, tokens do the theming — see doc 03).
   - `--standalone`: modern Angular; pages are standalone components.
   - `--routing`: routing is first-class from minute one (see doc 04).
2. **Add the canonical layout** (`core/`, `modules/`, `shared/`) so every project looks the
   same and every artifact has an obvious home (see doc 02).
3. **Wire the styling system**: Tailwind 4 + a `theme.css` + a `tokens/` folder, imported
   from `styles.css` (see doc 03).
4. **Wire i18n** (transloco): text is translated, never hardcoded.
5. **Wire the single backend contact** (`shared/api-sdk`): pages never touch raw HTTP.
6. **Add the design system** (`shared/design`): tokens + components, applied *after* the
   structure exists, non-invasively (see doc 06 and `ds-incorporation`).
7. **Add the app shells** (`shared/layouts`): the only place that renders `<router-outlet>`.

## Two phases — always

Construction is always **two phases**, per element:

- **Phase A — SKELETON (architecture):** create the canonical folders, placeholder files and
  wiring stubs. The instance is left buildable but empty of logic.
- **Phase B — POPULATE (engineering):** fill each element with real content (tokens,
  components, api-sdk generation, pages).

Why: it keeps the *form* deterministic and the *content* free. The skeleton is auditable
(architecture), the population is built on top (engineering), and **nothing is built before
its preconditions exist** (the verticality rule).

## The verticality (precondition) chain

```
CLI (ng) ─► workspace ─► core/modules/shared ─► design-system + tailwind ─► api-sdk ─► state ─► page ─► templates
   requires        requires            requires                requires        requires   requires   requires
```

Nothing is built if its predecessors do not exist; each how-to/orchestrator verifies its
preconditions before writing.

## Where this is enforced

- Layout and two-phase model: the constructor how-tos and the `canonical-files` /
  `source-layout` / `skeleton-vs-population` rules (this pack's module patterns).
- Styling: `styling-css-tailwind`.
- Backend contact: `api-sdk-only-contact`, and the page rule `no-http-client-in-page`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the instance is well-created when it is CLI-standard, uses CSS + Tailwind, has
the canonical layout, and every element was built in two phases respecting the precondition
chain.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
