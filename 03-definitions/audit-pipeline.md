# Glossary - audit-pipeline

> File: 03-definitions/audit-pipeline.md
> Tier: tech-neutral. One term, one file.

## Definition

- **audit pipeline** -the ordered ladder of deterministic rules that VERIFY a feature(and a prototype)across the whole tree:run each `check-<rule>.py` / `*_auditor.py` over the feature's slices,and report per-functionality compliance. It mirrors the build ladder(the same rule-bricks, now as auditors). When an audited artifact does not comply(in particular an externally-built prototype),the strategy is to build a NEW correct version inspired by the legacy,never to patch it. Its materialization lives per technology(the technology's own audit-pipeline ladder). Companion terms:`build-pipeline`,`fix-pipeline`,`rule`,`feature`.