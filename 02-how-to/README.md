# Akuri-OMA — How-To (form-mechanisms, NOT L1)

> This folder holds the **form-mechanisms** for producing each planning artifact of
> the authoring pipeline. It is support material — it clarifies and supports the
> core (L1) and evolves freely; it never softens a MUST or contradicts the principles.

## The Pattern

Each how-to is a **fillable form**, not a prose guide. Every topic folder `how-to-write-a-<topic>/`
contains exactly three things (the materialization of L1 rule 9 — probabilistic proposes,
deterministic guarantees):

| File | Role |
|------|------|
| `how-to-write-a-<topic>.template.md` | the **form**: ordered fields to fill to produce a conforming artifact. The template IS the conforming device. |
| `deterministic/check.py` | the **guarantee**: validates a filled form (fields present, header, no placeholders). Exit 0 PASS / 1 FAIL. |
| `probabilistic/propose.md` | the **proposer**: the AI prompt that fills the form. Its output is always submitted to `check.py`. |
| `examples/_conforming/` | a fully-filled, gate-passing artifact. |
| `examples/_gaps/`       | a deliberately non-conforming artifact showing the failures the gate rejects. |

## The Global How-Tos (authoring pipeline step → artifact)

These are **tech-neutral planning/support artifacts** — they apply at system level regardless
of stack. They are the how-tos in the global barrel:

| How-to topic | Produces (canonical artifact) | Pipeline step |
|--------------|-------------------------------|---------------|
| [`how-to-write-a-how-to/`](how-to-write-a-how-to/) | the how-to form itself (meta-mechanism) | meta |
| [`how-to-write-a-orchestrator/`](how-to-write-a-orchestrator/) | the per-technology orchestrator (assembles composite actions) | meta (authoring an orchestrator) |
| [`how-to-write-a-manifest/`](how-to-write-a-manifest/) | `00-project-manifest.md` | 1. Manifest |
| [`how-to-write-a-tech-stack/`](how-to-write-a-tech-stack/) | `01-tech-stack/<layer>/<tech>/<tech>-<major>.md` | 2. Tech-stack |
| [`how-to-write-a-instance-pool/`](how-to-write-a-instance-pool/) | `02-instance-pool/<layer>/<tech>.md` | 3. Instances |
| [`how-to-write-a-deployment/`](how-to-write-a-deployment/) | `03-deployment/<env>/<env>.md` | 4. Deployment |
| [`how-to-write-a-rule/`](how-to-write-a-rule/) | `04-rules/<level>/<layer>/<tech>/<rule>/<rule>.md` | 5. Rules |
| [`how-to-write-a-operational-area/`](how-to-write-a-operational-area/) | the Operational-Area declaration (which arena A1/A2/A3 an artifact lives in) | axis (levels vs areas) |
| [`how-to-write-a-engineering-tool/`](how-to-write-a-engineering-tool/) | `04-engineering-tools/<tool-id>.md` — a cross-project engineering tool (MCP server, memory, code-intelligence, CLI, agent) declared per project | 2. Tech-stack (tooling, not product) |
| [`how-to-write-a-specification/`](how-to-write-a-specification/) | `03-specifications/<layer>/<tech>/` — the construction machine (rules + how-tos + orchestrators) of one technology | authoring construction specs (A2, before deployment) |
| [`how-to-write-a-page-spec/`](how-to-write-a-page-spec/) | `05-features/<feature>/pages/<page>/page.mdl` — the page-spec schema (akuri-dal): template + setup/enhancements deltas + four-phase contract | 6. Features (per page, declared in the owning project) |

## How-To by Level / Per-Technology (NOT in the global barrel)

The feature-artifact how-tos (feature folder, functionalities) and the **role how-tos** go
**by level, per technology** — they are not global support docs. In particular, role how-tos
such as how-to-make-a-module, how-to-make-a-page, how-to-write-a-test are authored **inside
each selected technology**, following the SAME form-mechanism (template + deterministic +
probabilistic) but carrying that technology's own conventions (naming, test framework, layout,
maybe its connection-checkers).

At the instance level (L4, per-technology) there are **three citizens** — Rule, How-To,
Orchestrator (see `01-principles/02-methodology.md` §3bis):
- **Rules** are invariants (naming, imports, code-docs, dual-status, soft-delete, no-put,
  hexagonal, cross-module) that govern; they never construct.
- **How-tos** are atomic procedures that construct ONE artifact (entity, use-case, controller,
  test, swagger, documentation), each with proposer + deterministic checkpoint (+ tests where applied).
- **Orchestrators** (`orchestrate-<topic>` / `create-<principal-entity>`) verify preconditions,
  invoke the how-tos in canonical order, assemble the composite action, and **bundle the governing
  rules per step**. They are authored with [`how-to-write-a-orchestrator/`](how-to-write-a-orchestrator/)
  (kind=orchestrator).

- The **feature folder** (README = requirement, vertical = trace) is described by
  L1 `01-principles/04-features.md`; each feature folder is produced at its level, guided
  by the per-technology how-tos, not by a generic global how-to.
- A global prose how-to for these is over-engineered and redundant — that is why it is not kept here.
- The build/audit ladders of a feature are NOT documents: they are the per-technology
  orchestrator and its deterministic checkers (rule 9).

## Using It

1. Pick the global how-to for the planning artifact you must produce (bare topic name, not a path — the barrel resolves it).
2. Read `how-to-write-a-<topic>.template.md` — the fields are the contract.
3. Fill the form (AI proposer `probabilistic/propose.md` if you are the proposer).
4. Run `deterministic/check.py <artifact.md>` — iterate until PASS. A conforming artifact is one that passes its gate.
5. For feature/role artifacts, author the per-technology how-to first (same form-mechanism), then fill it.