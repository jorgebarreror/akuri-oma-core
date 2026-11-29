---
file: 02-routing.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 3
title: PRINCIPLE_ROUTING
summary: Routing the Angular way in Next.js — a declared registry (routes.ts), a shell
  that wraps the feature modules, and folders that are the URLs; route groups organize
  without adding a segment.
---

# 02 — Routing

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how a URL maps to a page, declared once and read like Angular's `app.routes.ts`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARED_ROUTES; ARCH_PATTERN=SHELL_WRAPS_MODULES.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONS_OVER_CONFIG.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-MODEL

WRITE INFO: the registry `src/app/routes.ts` declares every path once (`ROUTES`) AND the
initial page (`ROUTES.home`); `next.config.mjs` redirects `/` there (no `src/app/page.tsx`
needed). It is the analog of Angular's `app.routes.ts`.

WRITE INFO: the URL IS the folder: `modules/<module>/pages/<page>`. A module MAY carry a
`layout.tsx` (the shell) that wraps its pages; a page never reimplements the shell.

```text
next.config.mjs             # '/' -> redirect(ROUTES.home)  (the initial page)
src/app/
  layout.tsx                # MANDATORY root layout (delegates to shared/layouts)
  routes.ts                 # the declared registry + ROUTES.home (initial page)
  modules/
    <module>/
      layout.tsx            # OPTIONAL shell wrapping the module pages
      pages/
        <page>/page.tsx     # /modules/<module>/pages/<page>
```

WRITE RULE: only the shell renders the chrome; a page never reimplements it. — MUST

WRITE RULE: every declared path lives in `routes.ts`; no literal path in a `next/link`.
— MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when the build emits the declared routes and the naming
gates pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
