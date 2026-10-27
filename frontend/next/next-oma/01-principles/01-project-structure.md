---
file: 01-project-structure.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 2
title: PRINCIPLE_PROJECT_STRUCTURE
summary: The App Router tree — app/ segments, layout.tsx (the shell), page.tsx (the page)
  and route.ts (HTTP handlers); colocated data, state and sections per page.
---

# 01 — Project structure

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the shape of a Next.js instance: where the shell, the pages and the handlers
live, and how a page colocates its logic and sections.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_SEGMENTS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COLLOCATION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the tree mirrors the Angular instance — `src/app/{core,modules,shared}`:

```
src/
  globals.css                # global styles (imports the design-system theme) — like Angular's src/styles.css
  app/
    layout.tsx               # MANDATORY root layout — the index.html equivalent; delegates to shared/layouts
    routes.ts                # the declared registry + the initial page (ROUTES.home)
    core/                    # cross-cutting, transversal and MANDATORY (system management)
    shared/                  # design (DS) · ux · layouts/ (RootLayout, MainLayout) · pages/ · api-sdk…
    modules/
      <module>/              # a feature module (kebab-case)
        layout.tsx           # OPTIONAL shell that wraps every page of the module
        pages/
          <page>/            # one folder per page
            page.tsx         # the page (orchestrator) + @akuri-page marker
            <page>.contract.ts # the state seam
            <page>.data.ts   # the sole backend contact
            <page>.mock.ts   # fake data (when applicable)
            sections/        # dumb sections (presentational)
            docs/            # originals + proposal (when converted from HTML)
```

WRITE RULE: the alias `@/*` maps to `src/app/*` (`@/shared/design`, `@/core/...`). — MUST

WRITE RULE: a page never reimplements the shell; the shell is the nearest `layout.tsx`.
— MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when the instance-conformance gate passes and pages are
located at their segment.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
