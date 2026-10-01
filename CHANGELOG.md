# Changelog

All notable changes to `akuri-adl` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-09-28

### Added

- The engine **owns** the Akuri Design Language: grammar
  (`02-language/adl-language.md`) and the source-of-truth vocabulary
  (`02-language/vocab.base.yaml`, with the families plus a `roots` group).
- Parser and semantic tree with addressable blocks (`src/adl.mjs`).
- Hard norms N01…N11 as a deterministic gate (`src/check.mjs`).
- Renderer-agnostic **Design Plan** (`src/plan.mjs`, `schemaVersion: 1`).
- CLI `adl`: `check`, `parse`, `tree`, `binds`, `plan`, `check-self`, `mcp`,
  `version`; `check` emits the `PASS:/FAIL:/WARN:/INFO:` tool contract.
- MCP stdio adapter: `adl_version`, `adl_check`, `adl_tree`, `adl_binds`,
  `adl_parse`, `adl_plan`.
- Versioned JSON Schemas for vocab, AST and Plan (`schemas/`).
- Example vertical: `examples/landing.adl`, `examples/index.adl` and data.
- Test suite (`node --test`).
