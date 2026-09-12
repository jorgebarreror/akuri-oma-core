# Akuri-OMA — The Reduced Lexicon

> File: 03-definitions/README.md
> Tier: tech-neutral. One term per file. The single source of truth for the language of the system.

The lexicon is kept minimal: only the terms that carry weight in the core principles and the it-forms (`feature`, `functionality`, `architecture`, `engineering`, `build`/`audit` pipelines, `workflow`, `rule`, `override`, `level-of-authority`, `strict-by-default`, `manifest`, `instance-pool`, `test`, `akuri-oma`). Terms that were pruned (environments, naming-convention, layer, element-id, boilerplate, etc.) were moved to the legacy corpus; their meaning lives in the principles, not in separate files.

| Term | Quick meaning |
|------|---------------|
| [`akuri-oma.md`](akuri-oma.md) | the methodology: generate software from rules applied hierarchically |
| [`feature.md`](feature.md) | WHAT the system must do (a capability) |
| [`functionality.md`](functionality.md) | totally vertical unit: persistence → backend → frontend → back |
| [`architecture.md`](architecture.md) | WHERE + HOW (placement + structure); never judges "works" |
| [`engineering.md`](engineering.md) | whether it works and how pieces glue |
| [`build-pipeline.md`](build-pipeline.md) | ladder of rule-bricks that ASSEMBLE |
| [`audit-pipeline.md`](audit-pipeline.md) | ladder of deterministic rules that VERIFY |
| [`workflow.md`](workflow.md) | the state of data and its transformations (a dimension, not a layer) |
| [`rule.md`](rule.md) | normative statement; MUST wherever it applies |
| [`how-to.md`](how-to.md) | the L4 citizen that CONSTRUCTS ONE artifact, atomically; runs within the rules that govern it |
| [`orchestrator.md`](orchestrator.md) | the L4 citizen that ASSEMBLES: verifies preconditions, invokes how-tos in order, bundles governing rules per step; NEVER uses a rule directly |
| [`override.md`](override.md) | scoped, audited direction of a strict rule |
| [`level-of-authority.md`](level-of-authority.md) | the decision scope of a rule (L1..L5) |
| [`operational-area.md`](operational-area.md) | the physical arena of work (A1 Methodology · A2 Specification · A3 Execution) |
| [`strict-by-default.md`](strict-by-default.md) | rules strict unless a valid override |
| [`manifest.md`](manifest.md) | the project's purpose + scope (source of truth) |
| [`instance-pool.md`](instance-pool.md) | ONE declared instance of a technology (L4) |
| [`engineering-tool.md`](engineering-tool.md) | a capability the system uses to build/verify (MCP server, memory, code-intelligence, CLI, agent); declared per project, distinct from product technologies |
| [`test.md`](test.md) | deterministic behavior-gate: verifies predictable results for given inputs |

Add a term here only when it carries real weight across the corpus; otherwise fold it into a principle or a how-to. One term, one file, one unambiguous sense (L1 rule 3).