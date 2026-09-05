# Glossary - build-pipeline

> File: 03-definitions/build-pipeline.md
> Tier: tech-neutral. One term, one file.

## Definition

- **build pipeline** -the ordered ladder of rule-bricks(assemblythat turn a feature's WHAT into a conforming artifact:analyze domain,scaffold,generate ports/use-cases/controllers/adapters,connect,test. Each step proposes(probabilistically)and is gated by its deterministic checker. Its materialization lives per technology(the technology's own build-pipeline ladder). It is the construction face of the same bricks that the audit pipeline verifies. Companion terms: `audit-pipeline`,`fix-pipeline`,`rule`.