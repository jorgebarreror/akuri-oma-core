---
file: layouts.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: LAYOUTS
summary: The app shell (header, aside/nav, `<router-outlet>`, footer) must be shared by many
category: page
---

# AI-09 Layouts (page shells) — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The app shell (header, aside/nav, `<router-outlet>`, footer) must be shared by many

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

WRITE INFO: > Level L4 · Arena A3 · Governs `projects/invesnetwork/src/app/shared/layouts` · Type: implementation

## Problem

The app shell (header, aside/nav, `<router-outlet>`, footer) must be shared by many
routes, but pages must not know they live inside a shell (a page must be deployable in
any layout). If each page embeds its own shell, structure and guards are duplicated
and the single-`router-outlet` rule breaks.

## When to use it

Every top-level area of the app that shares a shell: authenticated main area, auth,
legal, public tunnel, sandbox, 404. One layout per shell.

## Solution / implementation in this stack

**Shared page shells** in `shared/layouts/`, composed of DS containers + header/aside
+ `<router-outlet>`, wrapping lazy page groups. Pages reference NO layout (AI-02 routes
bind page ↔ layout).

```
projects/invesnetwork/src/app/shared/layouts/
  auth-layout/        ← auth area shell
  legal-layout/       ← legal area shell
  sandbox-layout/     ← scratch area shell
  super-layout/       ← main authenticated shell (SuperLayoutPage)
  tunnel-layout/      ← public inspection / 404 minimal shell
```

Real A3 wiring (`app.routes.ts`): each top-level route declares `component: <Layout>`
and `loadChildren: <module>.routes`:

```ts
{ path: 'main', component: SuperLayoutPage, canActivate: [authGuard],
  loadChildren: () => import('./modules/main.routes').then(m => m.MAIN_ROUTES) },
{ path: 'auth', component: AuthLayout,
  loadChildren: () => import('./modules/auth/auth.routes').then(m => m.AUTH_ROUTES) },
{ path: '404', component: TunnelLayout,
  loadChildren: () => import('./shared/pages/not-found.routes').then(m => m.NOT_FOUND_ROUTES) },
```

Invariants (MUST):
1. **Only the layout renders `<router-outlet>`** — pages, integrators and sections
   never do (ÁREA B layout contract, STEP D6; AI-07).
2. Layouts are eager (`component:`); pages are lazy (`loadChildren`/`loadComponent`).
3. Layouts live in `shared/layouts` and MUST NOT depend on `modules`, `shared/design`
   ↔ `shared/layouts` must not depend on each other (both may rely on `core`) —
   `source-layout.md` frontend rules.
4. Guards that protect a whole area attach at the route (`canActivate`), not inside
   the layout component.
5. The layout composes with DS containers (`ds-container` chain) so it conforms to the
   same container contract as pages (AI-07).

## Out of scope / limits

- Layout-internal nav menus/widgets come from `shared/ux`/`shared/design` (AI-05/AI-08).
- Creating a layout is `how-to-create-layout` (A2 `03-app-elements/how-tos`);
  this doc states where shells live and their invariants.
- Per-app shells of other workspace apps (`invesnetwork-admin`, `-public`, …) follow
  the same pattern in their own `src/app/shared/layouts`.

## Deterministic gate and status

- `check-layout-contract` (ÁREA B): single-`router-outlet` + container chain.
- A2 reference: `akuri-market/…/03-app-elements/rules/skeleton-vs-population`,
  `how-to-create-layout`.
- **Status:** ✅ in use — five layouts under `shared/layouts/`, wired in `app.routes.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
