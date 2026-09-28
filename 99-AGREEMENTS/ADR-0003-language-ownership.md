# ADR-0003 — The engine owns the language; A1 consumes it

- Status: accepted
- Date: 2026-09-28
- Deciders: akuri-oma maintainers
- Supersedes in part: ADR-0001 (its governance clause "the language is normative in A1")

## Context

ADR-0001 built the engine as a standalone artifact and left the language
**normative in A1** (`akuri-oma-system/05-pseudocode`), shipping a *pinned copy*
of `vocab.base.yaml` in this repository for standalone use. That decision kept a
single "owner" on paper but produced two copies that can drift:

- two `vocab.base.yaml` files (the A1 original and the pinned copy);
- two checkers for the same grammar (A1's `tools/check-syntax.py` and this
  repository's `src/checksyntax.mjs`);
- consumers (the harness policy, the OMA MCP, A1's own corpus gate) hard-wired to
  the A1 paths.

A "pinned copy + sync test" is a mitigation, not a guarantee: it detects
divergence after the fact instead of making it impossible.

## Decision

Invert the ownership. **`akuri-pseudocode` owns the pseudocode language and is
the single source of truth**:

- the grammar moves here as `02-language/pseudocode-language.md` (normative);
- `02-language/vocab.base.yaml` stops being a copy and becomes the source;
- `src/checksyntax.mjs`, exposed by `bin/oma.mjs check-syntax` (CLI) and the MCP
  `oma_check_syntax`, is the **only** implementation of the checker;
- `akuri-oma-system` (A1) keeps `05-pseudocode/` as a **consumer**: a stub that
  documents the contract and a barrel that INVOKEs the engine. It restates
  neither the grammar nor the vocabulary, and ships no checker.

Consumers load the language through the engine:

- CLI: `node bin/oma.mjs check-syntax --vocab 02-language/vocab.base.yaml --path <doc>`;
- MCP: `oma_check_syntax`;
- A1/how-tos: `INVOKE --tool=check-syntax` resolved by the barrel to the engine.

## Consequences

Positive:

- One vocabulary, one grammar, one checker. Divergence is structurally
  impossible, not merely detected.
- A1 becomes a normal consumer, consistent with "A1 governs the methodology; it
  does not own the engine's language".

Negative / mitigations:

- The engine is now normative, so a language change is a change to this
  repository (still versioned by SemVer + `schemaVersion` per ADR-0002). A1 and
  other consumers pick it up by updating the pinned engine path.
- Consumers outside Node must reach the engine (CLI or MCP). The CLI/MCP surface
  is the contract; nothing re-implements the grammar.

## Alternatives rejected

- **Keep A1 normative + a pinned copy + a sync test.** Rejected: two sources can
  still drift; a test only reports the drift.
- **Move ownership to A1 and make the engine depend on it.** Rejected: breaks the
  engine's independence (ADR-0001) and couples the runtime to a corpus.
- **Keep both checkers (JS and Python) with a parity test.** Rejected: two
  implementations of the same rule is exactly the divergence this ADR removes.
