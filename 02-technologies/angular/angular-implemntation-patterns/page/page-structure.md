# AI-03 Page Structure — Implementation Pattern

> Level L4 · Arena A3 · Governs `modules/<module>/pages/<page>/` · Type: implementation

## Problem

Pages in a large app accumulate logic (state, data loading, formatting, layout) in a
single component until they become unmaintainable and untestable. The page needs a
fixed internal anatomy so every screen has the same shape: the **orchestrator page**,
a **universal integrator**, **dumb sibling sections**, and a **business/state** layer.

## When to use it

Every feature page (`modules/<module>/pages/<page>/`). This is the mandatory page
anatomy for all screens in the main app.

## Solution / implementation in this stack

Real A3 anatomy (`modules/invespassport/pages/passport-launcher/`):

```
passport-launcher/
  passport-launcher.page.ts            ← ORCHESTRATOR (PIM): providers + renders integrator, renders NO content
  business/
    data/   …mock.data.ts              ← data access (api-sdk via data service; see AI-04)
    models/ …model.ts                  ← page domain models
    state/  passport-launcher.state.service.ts  ← state service owned by the page
  integrators/
    passport-launcher.universal.integrator.ts  ← composition root of sections
    index.ts
  sections/                            ← dumb siblings (AI-07)
    index.ts
    passport-launcher-body-welcome.section.ts
    passport-launcher-body-search.section.ts
    passport-launcher-body-app-card.section.ts
```

**1. Page = orchestrator (PIM).** Real A3 `passport-launcher.page.ts`:

```ts
@Component({
  selector: 'app-passport-launcher-page',
  standalone: true,
  imports: [PassportLauncherUniversalIntegrator],
  providers: [PassportLauncherStateService],   // state provided HERE, at page scope
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<div passport-launcher-universal-integrator></div>',
  host: { style: 'display: block; width: 100%; height: 100%;' },
})
export class PassportLauncherPage {
  constructor() {
    const themeSvc = inject(ThemeService);
    themeSvc.pageMetadata.set({ page: 'passport-launcher', route: '/main/launcher', layout: 'main-layout', … });
  }
}
```

The page provides state + data services, sets page metadata (for the DS inspector /
audit), and renders ONLY the universal integrator. It contains no layout markup and no
business rules.

**2. Universal integrator** — the single composition root that renders the sibling
sections and owns page layout (header/body/footer scaffolding). Real A3
`integrators/passport-launcher.universal.integrator.ts`: standalone `@Component`
importing the section components, `changeDetection: Eager` (it composes), reading the
same `PassportLauncherStateService` via `inject`.

**3. Business/state layer** — `business/state/*.state.service.ts` holds the page state
(e.g. `state.userName()`, `state.apps()` as signals), `business/data/*.data.service.ts`
talks to the api-sdk (AI-04) and feeds the state, `business/models/*.model.ts` are the
page DTOs. State owns the **PRIMARY LOAD** (`api-sdk-load-post-pattern`): the page loads
once on init and every section consumes the same loaded state — no section loads its
own data.

Invariants (MUST):
1. Page `@Component` is `standalone: true` + `ChangeDetectionStrategy.OnPush` (sections:
   `OnPush`; only the integrator may be `Eager`).
2. The page declares its own state/data services in `providers:` (page-scoped, not
   `root`), so pages are isolated.
3. Sections never load data and never mutate state directly — they call the state
   service (dumb siblings, AI-07).
4. `themeSvc.pageMetadata.set(...)` is set by the page constructor (audit/inspector
   contract) — real A3 behavior.
5. Barrel files: `integrators/index.ts` and `sections/index.ts` export the page's
   components.

## Out of scope / limits

- Cross-page shared state is NOT this pattern (use `shared/core` state services, e.g.
  `SharedAuthStateService`, or `core/state`).
- Design-system compliance of the page/sections is AI-05/AI-06/AI-07.
- Populating a page with content is `how-to-populate-page` (A2), not this anatomy doc.

## Deterministic gate and status

- Page anatomy audit: `angular-akuri-oma-module/how-to/pages/how-to-create-page` +
  `angular-akuri-oma-page` tools (`tools/02-audit-architecture`, `tools/01-locate-page`,
  `tools/04-run-gate`).
- A2 reference: `akuri-market/03-project-specs/frontend/angular/03-app-elements/`
  (`how-to-create-page`, `how-to-populate-page`, rule `skeleton-vs-population`).
- **Status:** ✅ in use — all `modules/*/pages/*` follow this anatomy.