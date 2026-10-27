---
file: 07-naming.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 8
title: PRINCIPLE_NAMING
summary: How every file and folder is named — the TYPE lives in the FILE name
  (<feature>.<type>.ts) and the FEATURE lives in the FOLDER name; kebab-case; and the
  class/selector convention (the root keeps the type, its parts drop it).
---

# 07 — Naming

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how a file and a folder are named, and why — so any reader (a person or a
gate) can tell WHAT a thing is from its name alone, without opening it.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_IDEA_PER_FILE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > The name says WHAT the file is

## 1. The TYPE lives in the FILE name

Every file is `<feature>.<type>.ts`, where `<type>` is one of the canonical suffixes. The
type is part of the name and is **never dropped**:

| Role | Suffix | Example |
|---|---|---|
| Angular view roles | `.page.ts` · `.layout.ts` · `.section.ts` · `.integrator.ts` | `welcome.page.ts`, `main.layout.ts`, `welcome-hero.section.ts` |
| DS / UX parts | `.component.ts` (dumb) · `.container.ts` (smart) | `button.component.ts`, `ds-panel.container.ts` |
| Logic roles | `.data.service.ts` · `.state.service.ts` · `.state.contract.ts` · `.model.ts` · `.mock.data.ts` | `welcome.data.service.ts`, `welcome.state.contract.ts` |
| Wiring | `.routes.ts` | `welcome.routes.ts` |
| Support | `.util.ts` · `.constants.ts` · `.mapper.ts` | `calendar.util.ts` |
| Test | `.spec.ts` | `welcome.state.service.spec.ts` |

A `@Component` file MUST carry its type suffix (`.component` for design-system parts, or
the role `.page | .layout | .section | .integrator`). A file called `main.ts` that declares a
layout is wrong; it is `main.layout.ts`.

The only exception is the Angular root bootstrap component, which the Angular 20+ CLI names
`app.ts` (no type suffix); it is the app shell, not a feature file.

## 2. The FEATURE lives in the FOLDER name

The folder is the **feature** (`main`, `welcome`, `alerts`) — never the type. A feature
folder MUST NOT end with a role suffix (`-page`, `-layout`, `-section`, `-integrator`,
`-component`): it is `layouts/main/`, not `layouts/main-layout/`; `pages/welcome/`, not
`pages/welcome-page/`.

The container slots (`pages/`, `layouts/`, `modules/`, `components/`, `sections/`,
`integrators/`, `business/`, `data/`, `state/`, `contracts/`, `models/`) are the structural
slots and ARE allowed — they are not feature folders.

## 3. kebab-case, always

Feature names and file basenames are kebab-case: lowercase words joined by `-`
(`main-brand`, `welcome-header`, `ds-container`).

## 4. Classes and selectors

- Classes are PascalCase. **The ROOT keeps the type** — `WelcomePage`, `MainLayout` — while
  its **parts drop it** — `WelcomeHeaderSection`, `MainBrandSection`.
- Selectors are kebab-case with an `app-` prefix: `app-welcome-page`, `app-main-brand-section`.

## Where each idea is enforced

Rules: `component-filename-kebab-case` (basenames are kebab-case), `component-file-suffix`
(a `@Component` carries its type), `folder-feature-not-type` (the folder is the feature) and
`business-layer-structure` (the logic layer uses canonical folders and suffixes). The
selectable set is the ruleset `angular-naming`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when every file carries its type, every feature folder is
named by its feature, names are kebab-case, and the naming rules pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
