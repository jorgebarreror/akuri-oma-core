# Features — The Mechanism to Describe WHAT Is Built

> File: 01-principles/04-features.md
> Position: the fifth document. HOW to describe a feature and the functionalities that compose it.

## 1. Feature vs Functionality

- **Feature** — the WHAT: a capability the system must do. Realized by workflows, decomposed into functionalities. Not a page, service, table or workflow.
- **Functionality** — a **totally vertical unit** of a feature: it traverses the ENTIRE cycle `persistence → backend → frontend → back`, in both directions. Never a single-layer piece; belongs to exactly one feature.

## 2. The Five Documents (the penta) — same feature, five scopes, never mixed

| # | Document | Domain | Content |
|---|----------|--------|---------|
| 1 | `<feature>.md` | Conceptual | **WHAT**, "we are at zero": purpose, capabilities, boundaries, functionalities table. No technology. | 
| 2 | `<feature>.architecture.md` | Architecture | **WHERE + HOW**: placement per layer, structure, data model, top-down vertical trace. Structure-checker is the gate; never judges "works". |
| 3 | `<feature>.engineering.md` | Engineering | **does-it-work**: every placed element wired to its declared dependencies; connection-checker is the gate; bottom-up, never contradicts. |
| 4 | `<feature>.build.md` | Build | the ordered ladder of rule-bricks that ASSEMBLE the feature. |
| 5 | `<feature>.audit.md` | Audit | the ordered ladder of deterministic gates (structure + connection + test suite) that VERIFY the feature. |

- All five MUST use the **SAME set of functionalities**. A functionality missing from any document is a **model bug**; one crossing into another feature's placement is a **boundary violation**.
- Every functionality carries the **bidirectional vertical element chain**:
  - **Top-down** (functionality → layers): at least one element per layer — `table(s) → records → use-case(s) → endpoint(s) → api-sdk contact(s) → state-service method(s) → page + section(s) → back`. — MUST
  - **Bottom-up** (layers → functionality): every placed element traces back to its owning functionality; an element owned by no functionality is an **orphan** (model bug). — MUST

## 3. Refactoring a Non-Conforming Artifact

When an audited artifact does not comply (especially an externally-built prototype): do NOT patch it piecemeal. Build a **NEW version** that takes the legacy as a **guide of intent**, applies the correct build ladder and correct audit, and is inspired by (but not bound to) the legacy structure. Preserve the legacy as reference.

## 4. Boundaries (anti-overlap)

Each feature MUST declare what it covers and what it does NOT cover, citing the owning feature for each related-but-out-of-scope domain. If a feature does not fence off related domains, multiple features would claim them → contradiction.

## References

- Methodology (pipeline): `02-methodology.md` §1 · Rules: `03-rules.md` · Overrides: `05-overrides.md`
- Authoring: the per-feature documents are produced at their level via per-technology how-tos — see `../02-how-to/README.md` § "How-To by Level / Per-Technology" (there is no global feature how-to; the penta mechanism is §2 above).
- Glossary: `../03-definitions/feature.md`, `../03-definitions/functionality.md`