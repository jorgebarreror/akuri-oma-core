# Specification — <Technology> (construction)

> File: 03-project-specs/<layer>/<tech>/README.md
> Element-id: <layer>.<tech>.<purpose> · Version: <read from 01-tech-stack>
> Level: L4 (per-technology) · Area: A2 (declares) · Produced by: <how-to-write-a-spec> (or manual, mirroring this template)

What THIS technology is FOR and what its construction spec governs.

## barrel

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `rules/canonical-files.md` | the tech's whitelist (never renamed, never a violation) |
| Rule | `rules/<topic>.md` | <one invariant per file> |
| How-To | `how-tos/how-to-<artifact>/` | constructs ONE <artifact> |
| Orchestrator | `orchestrators/orchestrate-<topic>.md` | assembles <composite action> from how-tos, bundled rules |

## source of truth / coherence

- Real monorepo (A3) is the truth. MUST match `01-tech-stack/` version + `02-instance-pool/` location.
- The first rule of the tech is its `canonical-files.md` whitelist.

---
**Template usage (delete this block when replicating):** copy `_template/` to
`03-project-specs/<layer>/<tech>/`, then create `rules/ how-tos/ orchestrators/` and fill each
README from the filled `backend/nestjs/` exemplar. A technology that does not orchestrate
construction (a pure helper/format) becomes a LIGHT spec: keep only `README.md` + `rules/canonical-files.md`.