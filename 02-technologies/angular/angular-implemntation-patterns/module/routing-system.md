---
file: routing-system.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: ROUTING_SYSTEM
summary: A large Angular app with many screens needs a routing strategy that keeps startup
category: module
---

# AI-02 Routing System — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A large Angular app with many screens needs a routing strategy that keeps startup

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

WRITE INFO: > Level L4 · Arena A3 · Governs `app.routes.ts` + `modules/*/routes.ts` · Type: implementation

## Problem

A large Angular app with many screens needs a routing strategy that keeps startup
small (lazy loading), groups routes by product slice, protects authenticated areas,
and preserves the design system (layouts own the shell; pages own only content).

## When to use it

Every app route in the workspace. New screens are added as lazy `loadComponent`
entries inside their module's routes file; new top-level areas (e.g. a public tunnel)
are added in `app.routes.ts` with their own layout.

## Solution / implementation in this stack

Two-level routing: **eager layouts + lazy pages** (`app.routes.ts`):

```
projects/invesnetwork/src/app/
  app.routes.ts                       ← root: layouts eager, module groups lazy
  modules/<module>/<module>.routes.ts ← one lazy Routes array per module (AI-01)
  shared/layouts/*                    ← the eager shells (AI-09)
```

Root routes (real A3, `app.routes.ts`):
- `'' → redirectTo 'auth'`.
- `sandbox` → `SandboxLayout` + `loadChildren` `sandbox/…/auth-sandbox.routes` (scratch area for built pages).
- `auth` → `AuthLayout` + `loadChildren` `modules/auth/auth.routes`.
- `legal` → `LegalLayoutComponent` + `loadChildren` `modules/legal/legal.routes`.
- `main` → `SuperLayoutPage` + `canActivate: [authGuard]` + `loadChildren` `modules/main.routes` (the protected area).
- `shared-inspection/:token` → `TunnelLayout` + `loadChildren` `modules/invesinspect/invesinspect.routes` (public inspection tunnel).
- `404` → `TunnelLayout` + `shared/pages/not-found.routes`; `'**' → redirectTo '404'`.

Module routes (real A3, `modules/invespassport/passport.routes.ts`): a flat `Routes`
array, one `loadComponent` entry per page, grouped by comment blocks:

```
{ path: '', loadComponent: () => import('./pages/passport-launcher/passport-launcher.page').then(m => m.PassportLauncherPage) },
{ path: 'launcher', loadComponent: () => import(/* same */) },
{ path: 'credentials', loadComponent: () => import('./pages/passport-credentials/…').then(m => m.PassportCredentialsPage) },
…
{ path: 'profile/roles/:id', loadComponent: …PassportProfileConditionsPage },
{ path: 'profile/legal', redirectTo: '/legal/privacy-policy' },
```

Invariants (MUST):
1. Every feature page is lazy: `loadComponent` (or `loadChildren` for groups) — never
   eager page imports. Only **layouts** are eager.
2. Each module owns exactly ONE routes file (`<module>.routes.ts`) exporting a
   `<MODULE>_ROUTES` constant, wired via `loadChildren` in `app.routes.ts`.
3. Protected areas declare `canActivate: [authGuard]` (+ `capabilityGuard` where
   fine-grained); guards live in `core/guards/` (AI-09/AI-04 boundary).
4. Paths are kebab-case and mirror the page folder name (predictable `import()`).
5. Cross-module redirects are legal by absolute path (e.g. `profile/legal` →
   `/legal/privacy-policy`), but page code never hardcodes sibling route internals.

## Out of scope / limits

- Route guards' logic (authz) is `core/`, not this pattern; this pattern only wires them.
- The `app.routes.ts` group wiring for the platform apps (`-admin`, `-public`, …) is
  per-app; this pattern documents the main app layout.
- Navigation menus/nav config is UX/DS (`shared/ux`, `ds-nav`), not routing.

## Deterministic gate and status

- Route generation/audit tooling: `angular-akuri-oma-module/how-to/routing/how-to-create-routes`
  (its `tools/` verify the routes file shape and lazy pattern).
- Lazy-loading discipline is verified by the A2 rules of reference
  (`akuri-market/03-project-specs/frontend/angular/03-app-elements/`) and the
  instance `deterministic/check.py`.
- **Status:** ✅ in use — `app.routes.ts` + per-module routes files across `modules/`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
