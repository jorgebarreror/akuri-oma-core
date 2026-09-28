# ADR-0001 — The pseudocode engine is a standalone artifact

- Status: accepted (the clause "the language is normative in A1" is superseded in part by ADR-0003)
- Date: 2026-09-25
- Deciders: akuri-oma maintainers

## Context

The pseudocode language is normative in A1 (`akuri-oma-system/05-pseudocode`).
The mechanisms that use it live in A2 (`akuri-oma-specifications`), and the applications
are A3. Until now each mechanism carried its own ad-hoc runners, and the only
generic executor was a dispatcher that ran a single check/build script.

An interpreted runtime is needed: parse pseudocode, resolve tools through a
barrel, execute control flow, and report. The question is where it should live.

## Decision

Build the engine as an **independent artifact**, `akuri-pseudocode`, with its own
repository, documentation, philosophy, schemas and tests. Any project consumes it
through a CLI, an MCP server, or a library import — never by forking it.

The normative language remains in A1. This repository ships a convenience copy of
`vocab.base.yaml` and always accepts `--vocab` so A1 stays the source of truth.

## Consequences

Positive:

- One validator (`check-syntax`) and one executor for A1, A2, A3 and external
  projects.
- Reuse from agents via the MCP adapter, and from apps via the CLI/library.
- The engine can be versioned and pinned independently (`schemaVersion`).

Negative / mitigations:

- Risk of vocabulary divergence. Mitigation: A1 is normative; the copy is a
  convenience only; CI can diff the two files.
- Tool execution is privileged. Mitigation: the barrel is explicit and
  versioned; the engine never discovers tools by convention; network happens
  only where a mechanism invokes a tool that uses it.

## Alternatives rejected

- **Embed in akuri-design (the fork).** Rejected: couples a general runtime to a
  design application and breaks A1→A2→A3 governance.
- **Keep per-mechanism runners.** Rejected: N divergent implementations of the
  same interpreter and no single validator.
