---
file: 05-modules.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 6
title: PRINCIPLE_MODULES
summary: How a feature module is built — one folder per feature, owning its routes and its
  pages, loaded lazily, with clear boundaries and no reach into other modules.
---

# 05 — Modules (features)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how a self-contained feature is organized and wired into the app.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ONE_FOLDER_PER_FEATURE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=MODULE_OWNS_ROUTES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > A module is a feature with a door (its routes)

## What a module is

A **feature module** is one folder under `modules/`. It groups the pages of one functional
area and **owns its routes**:

```
modules/<module>/
  <module>.routes.ts     # the door: wires this module's pages (lazily)
  pages/<page>/          # the pages (see doc 06)
    <page>.page.ts
    business/ sections/ [integrators/] i18n/ docs/
  common-pages/          # pages shared inside the module (optional)
```

Real A3: `modules/invesmarket/` with `invesmarket.routes.ts`, `pages/`, `common-pages/`,
`buyer-pages/`, `seller-pages/`.

## The rules

1. **One folder per feature.** Everything of a feature lives in its folder; its home is
   obvious.
2. **The module owns its routes** (`<module>.routes.ts`) and is **loaded lazily** from the
   area route in `app.routes.ts` (there is no router file loose in `modules/`).
3. **Pages belong to a module** and are wired in it (a page is valid only if routed).
4. **No module reaches into another module.** Cross-feature needs go through `shared`
   (design, api-sdk, layouts, shared ux/pages).
5. **The module is loaded inside a layout**, never next to it: the layout provides the
   shell and the single `<router-outlet>`.

## Why this shape

- **Discoverability**: to find a feature you look in one folder.
- **Laziness**: the routing boundary *is* the bundle boundary.
- **Isolation**: a module can change without touching others; the shared layer is the only
  meeting point.

## The chain, again

`app.routes.ts` (area + layout, eager) → `<module>.routes.ts` (pages, lazy) →
`pages/<page>/` (the page, doc 06). The area route lists its child modules; `modules/`
itself holds no router file.

## Where this is enforced

`canonical-files`, `source-layout` (a module's canonical shape), and the module-level page
checks (`check-page-canonic`, `check-page-wired-in-routes`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a module is well-built when it is one folder, owns its routes, is lazy, holds
its pages, and does not reach into other modules.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
