# ADR-0001 — ADL is a standalone language owned by akuri-adl

- Status: accepted
- Date: 2026-09-28
- Deciders: akuri maintainers

## Context

ADL (the Akuri Design Language) describes a page as a sketch so it can be
authored, reviewed and converted in isolation. It was born inside `akuri-studio`
(`01-language/README.md`, `src/adl.mjs`, `src/plan.mjs`), the system that also
carries data management, capabilities, viewers and the design-maker.

`akuri-studio` is already technology-neutral downstream: a sketch becomes a
**renderer-agnostic Design Plan** and each technology adapter
(`07-adapters/{angular,html,kotlin,next,react,svelte,vue}`) consumes the Plan and
never parses ADL. That proved the language does not need studio to be defined —
yet it lived there, coupled to one product. The sibling language, pseudocode, is
already external (`akuri-pseudocode`). Keeping ADL internal is an asymmetry, and
the OMA technology packs had begun to carry their own page dialect
(`vocab.proposal.yaml`) — the divergence risk this ADR removes.

## Decision

Extract ADL into an independent artifact, `akuri-adl`, mirroring
`akuri-pseudocode`:

- it **owns** the grammar (`02-language/adl-language.md`) and the vocabulary
  (`02-language/vocab.base.yaml`);
- it ships the parser, the hard norms N01…N11 and the **Design Plan**
  (`schemaVersion: 1`);
- consumers use it through a CLI (`adl`), an MCP server (`adl_*`) or a library
  import — never by forking or by keeping a copy.

`akuri-studio` becomes a **consumer**: its design-maker authors sketches, its
`astudio check` delegates to `adl check`, and its technology adapters keep
consuming the Plan unchanged. The design-system model, `$AKURI_HOME`, spaces,
viewers and the adapters remain studio's domain.

## Consequences

Positive:

- One grammar, one vocabulary, one norm gate. Divergence is structurally
  impossible, not merely detected.
- ADL is reusable by web and mobile (Angular, React, Vue, Svelte, Next, HTML,
  Kotlin, Flutter…) with a single description format.
- Same governance shape as pseudocode: language artifact owns; apps consume.

Negative / mitigations:

- One more artifact to version. Mitigation: SemVer + a `schemaVersion` per
  contract (vocab, AST, Plan), so consumers pin independently.
- Studio must reach the engine (CLI, MCP or import). Mitigation: the CLI/MCP
  surface is the contract; nothing re-implements the grammar.

## Alternatives rejected

- **Keep ADL inside akuri-studio.** Rejected: couples a general design language
  to one product and invites per-technology dialects.
- **Let each technology define its own page description.** Rejected: N
  divergent ontologies, no shared Plan, no single norm gate.
- **Give the Design Plan to studio and only extract the language.** Rejected:
  the Plan is the language's output contract; splitting them re-couples the
  engine to studio.
