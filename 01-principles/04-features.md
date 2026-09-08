# Features — The Mechanism to Describe WHAT Is Built

> File: 01-principles/04-features.md
> Position: the fifth document. HOW to describe a feature and the functionalities that compose it.

## 1. Feature vs Functionality

- **Feature** — the WHAT: a capability the system must do. Realized by workflows, decomposed into functionalities. Not a page, service, table or workflow.
- **Functionality** — a **totally vertical unit** of a feature: it traverses the ENTIRE cycle `persistence → backend → frontend → back`, in both directions. Never a single-layer piece; belongs to exactly one feature.

## 2. The Feature Folder (one folder, two documents)

A feature is a **folder** — not five prose documents. The folder captures the ONE thing the
construction machinery (how-tos + orchestrator) cannot derive: the requirement and its
vertical trace. It does NOT describe HOW to build — that is the per-technology orchestrator's
job (see `02-methodology.md` §3bis). It describes WHAT and WHERE.

| Folder file | Domain | Content |
|-------------|--------|---------|
| `<feature>/README.md` | Conceptual (the WHAT, "we are at zero") | purpose, capabilities, boundaries, functionalities table. No technology. |
| `<feature>/vertical.md` | Trace (the construction guide) | per functionality, the bidirectional vertical chain: top-down `table(s) → use-case(s) → endpoint(s) → api-sdk → page(s)` and bottom-up `element → functionality`; plus the completeness check. |

- Both files MUST use the **SAME set of functionalities**. A functionality missing from either
  file is a **model bug**; one crossing into another feature's placement is a **boundary violation**.
- Every functionality carries the **bidirectional vertical element chain**:
  - **Top-down** (functionality → layers): at least one element per layer — `table(s) → use-case(s) → endpoint(s) → api-sdk contact(s) → page + section(s)`. — MUST
  - **Bottom-up** (layers → functionality): every placed element traces back to its owning functionality; an element owned by no functionality is an **orphan** (model bug). — MUST
- A cell still **"pending"** while declared in `vertical.md` is the documented partial state
  (e.g. frontend not built yet); a cell missing WITHOUT declaration is a **vertical gap**.
- Completeness of a feature = every non-"pending" cell has its real artifact in A3 (the
  orchestrator's gates verify it). The build/audit ladders are NOT documents: they are the
  per-technology orchestrator and its deterministic checkers.

## 3. Refactoring a Non-Conforming Artifact

When an audited artifact does not comply (especially an externally-built prototype): do NOT patch it piecemeal. Build a **NEW version** that takes the legacy as a **guide of intent**, applies the correct build ladder and correct audit, and is inspired by (but not bound to) the legacy structure. Preserve the legacy as reference.

## 4. Boundaries (anti-overlap)

Each feature MUST declare what it covers and what it does NOT cover, citing the owning feature for each related-but-out-of-scope domain. If a feature does not fence off related domains, multiple features would claim them → contradiction.

## References

- Methodology (pipeline): `02-methodology.md` §1 · Rules: `03-rules.md` · Overrides: `05-overrides.md`
- Authoring: a feature enters as a folder under the project's `05-features/`; the per-technology
  how-tos and orchestrators execute it (there is no global feature how-to).
- Glossary: `../03-definitions/feature.md`, `../03-definitions/functionality.md`