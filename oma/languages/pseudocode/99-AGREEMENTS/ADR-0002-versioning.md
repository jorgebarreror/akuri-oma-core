# ADR-0002 — Versioning: SemVer for the engine, schemaVersion for contracts

- Status: accepted
- Date: 2026-09-25
- Deciders: akuri-oma maintainers

## Context

The engine is consumed by several independent artifacts (A1, A2, A3, the
akuri-design fork, external projects). Two different things change at different
rates:

1. the **engine implementation** (parsing, execution, CLI, adapters);
2. the **contracts** it promises (IR, barrel, tool I/O, conditions, reports),
   each already carrying its own `schemaVersion`.

Using one number for both would force consumers to re-pin when nothing they rely
on changed.

## Decision

- The **package** follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html),
  starting at `0.1.0`. It is the single source of truth for "which engine".
- Each **contract** keeps its own integer `schemaVersion` (currently `1`). It is
  bumped only on an incompatible change to that contract's required fields.
- Releases are marked with **annotated git tags** `vMAJOR.MINOR.PATCH`.
- `CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Version bump rules for the package:

- **MAJOR** — a change that makes a previously valid mechanism or IR invalid, or
  removes/renames a public export.
- **MINOR** — new capability, backwards compatible (new verb behaviour, new CLI
  command, new adapter, new optional contract field).
- **PATCH** — backwards-compatible fixes (bug fixes, message wording, docs).

Independence rule:

- Adding an **optional** field to a contract is a MINOR package bump and does
  **not** bump `schemaVersion`.
- Changing a **required** field, or its meaning, bumps that `schemaVersion`
  (and is at least a MINOR package bump).

## Consequences

- A consumer can pin `@akuri/pseudocode@^0.1` and independently check the
  `schemaVersion` of each contract it reads.
- The engine must state its compatibility: the CLI `oma version` and the MCP
  `oma_version` tool report both the package version and the protocol version.

## Alternatives rejected

- **One global number.** Rejected: couples unrelated change rates and forces
  needless re-pinning.
- **Date-based (CalVer).** Rejected: the project needs a compatibility signal,
  not a calendar one.
