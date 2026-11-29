# Changelog

All notable changes to `akuri-pseudocode` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
See `99-AGREEMENTS/ADR-0002-versioning.md` for how the package version relates to
the per-contract `schemaVersion`.

## [Unreleased]

## [0.2.0] - 2026-09-28

### Changed

- The engine now **owns** the pseudocode language. The grammar moved here as
  `02-language/pseudocode-language.md` and `02-language/vocab.base.yaml` is the
  source of truth, no longer a pinned copy of A1. `akuri-oma-system` (A1) and
  every other consumer use the engine instead of restating the language.
- `src/checksyntax.mjs` is now the single implementation of `check-syntax`
  (A1's `tools/check-syntax.py` is retired). See
  `99-AGREEMENTS/ADR-0003-language-ownership.md`.

### Removed

- The A1 conformance/parity test (`tests/a1-conformance.test.mjs`), replaced by
  `tests/a1-consumption.test.mjs`, which asserts A1 keeps no second source.

## [0.1.0] - 2026-09-25

### Added

- Deterministic engine core: `yaml-lite`, `vocab`, `parse` (A1 → IR), `condition`,
  `barrel`, `runner`, `interpreter`, `reporter`, `audit`.
- CLI `oma`: `check-syntax`, `parse`, `run`, `check-self`, `mcp`, `version`.
- MCP stdio adapter exposing `oma_version`, `oma_check_syntax`, `oma_parse`,
  `oma_run`, `oma_discover`.
- Versioned JSON Schemas for vocab, barrel and IR (`schemas/`).
- Contracts: IR, barrel, tool I/O, conditions, reports (`03-contracts/`).
- Example vertical mechanism `angular-endpoints`: 5 deterministic tools, a
  fixture page and a per-area gate (`examples/`).
- Test suite (`node --test`) and self-validating documentation (dogfooding via
  `oma check-self`).
