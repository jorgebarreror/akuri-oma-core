# Features Barrel — CifraFlow

> Folder: 05-features/ · Level: L2
> One FOLDER per feature: `README.md` (the WHAT: purpose, capabilities, boundaries,
> functionalities) + `vertical.md` (the construction guide: persistence → backend → frontend
> trace per functionality). The build/audit machinery is the per-technology orchestrator, NOT
> documents — the folder is the requirement the orchestrator executes.

## The features

| Feature | Owner | Folder | Status |
|---------|-------|--------|--------|
| `content-catalog` | gaming-core | `content-catalog/` | declared — core slices registered (register-prototype-game) |
| `game-auth` | core-services/iam + gaming-core | `game-auth/` | declared — auth contract (authenticate) implemented |
| `score-transmission` | gaming-core | `score-transmission/` | declared — transmit endpoint implemented (idempotent) |
| `conversion` | gaming-core | `conversion/` | declared — rate conversion + frozen effective rate |
| `accumulators` | gaming-core | `accumulators/` | declared |
| `rewards` | gaming-core + sponsor/guardian/teacher | `rewards/` | declared |
| `topics-levels` | support-services/catalog | `topics-levels/` | declared — topics/levels endpoints |
| `geography` | support-services/geography | `geography/` | declared |
| `auth-users` | core-services | `auth-users/` | declared — existing |
| `subscriptions` | monetization | `subscriptions/` | declared — existing (billing/subscriptions overlap pending) |
| `system-monitor` | system | `system-monitor/` | declared — audit/health |

## How to use

1. A feature enters as a folder with `README.md` (requirement) + `vertical.md` (trace) —
   written BEFORE any code of that feature.
2. The per-technology orchestrator executes the build against `vertical.md` (each row cell
   gets its real A3 artifact) — see `03-project-specs/<layer>/<tech>/orchestrators/`.
3. Completeness = every non-"pending" cell of `vertical.md` has its artifact; a cell still
   "pending" while declared in `vertical.md` is the documented partial state.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).