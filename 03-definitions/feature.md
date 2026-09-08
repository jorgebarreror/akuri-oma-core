# Glossary - feature

> File: 03-definitions/feature.md
> Tier: tech-neutral. One term, one file.

## Definition

- **feature** - an engineering statement of WHAT the system must do:a capability the user or system acquires;realized by workflows,and decomposed into functionalities.
- In Akuri-OMA a feature is materialized as a **folder** under `05-features/<feature>/` with TWO
  documents: `README.md` (the requirement: purpose, capabilities, boundaries, functionalities)
  and `vertical.md` (the construction guide: the persistence → backend → frontend trace per
  functionality). It is the requirement the per-technology orchestrator executes; it is NOT a
  build/audit document (those are the orchestrator's gates).
