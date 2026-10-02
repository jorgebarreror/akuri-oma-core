# A3 alignment codemods (invesnetwork)

Deterministic Python codemods used to align the real A3 app (`invesnetwork-platform`)
with the Akuri-OMA spec. **A2 governs; A3 is never bent** — each codemod only textually
rewrites A3 towards the declared anatomy. **`ng build` is the safety net**: after every
run, build and re-audit.

Order (Stage 1 → Stage 2). All take the **module or page folder** as `argv[1]`.

| # | codemod | what it does |
|---|---------|--------------|
| 1 | `align-page-declaration.py` | adds the `@akuri-page` block to every `*.page.ts`, derived from the existing `pageMetadata` + the real files (VL/FL, sections, integrators). |
| 2 | `align-state-contracts.py` | for every `business/state/*.state.service.ts`, creates `business/contracts/*.state.contract.ts` (abstract class) and makes the service `extends <State>Contract` + `super()` + import. |
| 3 | `align-page-canvas.py` | ensures each page's **integrator root** (and VL1 inline single-quoted page template) is `<ds-container kind="page">`. |
| 4 | `strip-token-fallbacks.py` | removes literal color **fallbacks** from `var(--ds-…, #hex\|rgba())` across every `*.ts` (iterative, so nested vars collapse). |
| 5 | `align-legal-content-page.py` | restructures flat content pages into the canonical anatomy (used for `legal`). |

## Verified modules (runner + official A2 context + build) — 11 modules / 88 pages
`legal` 60/60 · `auth` 72/72 · `invesbase` 72/72 · `investask` 72/72 · `invesseed` 84/84 ·
`invesadmin` 96/96 · `invespublic` 96/96 · `invescapital` 120/120 · `invesvalue` 120/120 ·
`invesagent` 132/132 · `invesflow` 132/132 — official `oma_context` per page: **PASS 15/15**.

## Gotchas (learned the hard way)
- `super()` must be inserted in **every** constructor, including `constructor(a: X) { }`, else `TS2377/TS17009`.
- Contracts must use **`Signal<unknown>`** for properties (covariant → always assignable; no type imports → no `TS2304/TS2416`).
- When copying the state's imports into the contract, copy the **full import statement** (multi-line safe) and **exclude** `@angular/*`, `../contracts/*` (self) and anything importing the **design** layer (`logic-no-design-import`).
- Design types must not live in `business/`: define them **locally in the model** (`DashboardChartSeries`, `DashboardTableColumn/Row`) and have the state import them from the model.
- `NgOptimizedImage` comes from **`@angular/common`**, never `@angular/core`.
- `<img>`: use `[ngSrc]`+`alt`; add ` fill` when the parent is `relative`, else `width`/`height` (from the `w-N` class, `N*4`).
- Stub/placeholder pages have **no business layer** → declare **FL0**, not FL1 (`page-conformance-declared`).
- The runner covers the PACK rules; the official context adds the **project** rules (e.g. `no-console-log`) — use both.
- Palette literals: `#4f46e5/#6366f1`→`--ds-viz-series-1`, `#3b82f6`→`-3`, `#10b981`→`-4`, `#f59e0b`→`-5`, `#9333ea`→`-2`; state colors → `--ds-color-state-{success,info,warning,danger}[-N]`; `#f1f5f9`→`--ds-surface-muted`; `#475569`→`--ds-text-muted`.
