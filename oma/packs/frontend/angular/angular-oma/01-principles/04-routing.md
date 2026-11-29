---
file: 04-routing.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 5
title: PRINCIPLE_ROUTING
summary: How routing works — eager layouts render the single router-outlet, feature
  modules load lazily, guards protect areas, and the URL is a declared contract.
---

# 04 — Routing

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the app decides what to show for a URL, and why it is split this way.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LAYOUT_EAGER_PAGES_LAZY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_ROUTER_OUTLET.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Layouts are the shell; pages are the content

## The two-level routing

`app.routes.ts` is small and declarative. Each top-level route binds **a layout** (eager)
to **a lazy group of pages**:

```ts
{ path: 'auth', component: AuthLayout,
  loadChildren: () => import('./modules/auth/auth.routes').then(m => m.AUTH_ROUTES) },

{ path: 'main', component: SuperLayoutPage, canActivate: [authGuard],
  loadChildren: () => import('./modules/main.routes').then(m => m.MAIN_ROUTES) },

{ path: '404', component: TunnelLayout,
  loadChildren: () => import('./shared/pages/not-found.routes').then(m => m.NOT_FOUND_ROUTES) },
{ path: '**', redirectTo: '404' },
```

- **Layouts are eager** (`component:`): the shell (header/aside/body/footer +
  `<router-outlet>`) loads immediately so the app frame is stable.
- **Features are lazy** (`loadChildren`): a module's pages load only when the area is
  visited — faster start, smaller bundles.

## The rules behind it

1. **Only the layout renders `<router-outlet>`.** A page never does. The layout is the
   shell; the page is embedded inside it. This is why a page can be moved to another layout
   without changing the page.
2. **Guards attach to the route**, not inside a component: `canActivate: [authGuard]`
   protects a whole area at the routing layer.
3. **The URL is a contract**: a page declares its `route` (in its descriptor and comments)
   and the module wires exactly that path. Declared = routed.
4. **A page is only valid if it is routed** (associated to a route).
5. **A 404 fallback (`**`)** keeps unknown URLs inside a minimal layout.

## Where the pages live under a module

The **area route in `app.routes.ts`** declares its child modules; each module owns its
`<module>.routes.ts`, which wires its pages (lazily) under the area's path. There is **no
router file loose inside `modules/`** — the aggregation lives in the app router. So the
chain is: `app.routes.ts → <layout> → <module>.routes.ts → page`.

## Evidence (real A3)

`app.routes.ts` with `AuthLayout`/`SuperLayoutPage`/`TunnelLayout` (eager) + `loadChildren`
(lazy) + `canActivate: [authGuard]` + `404`. Each module has its `<module>.routes.ts`.

## Where this is enforced

The page rules `page-architecture-declared` (declares `route`) and the module checks
`check-routes` / `check-page-wired-in-routes` (the page is wired, lazily).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: routing holds when layouts are eager, features lazy, only the layout renders the
outlet, guards sit on routes, and every page declares and matches its route.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
