# Proposer — Rule "cross-module"

Your job: PROPOSE the normative statement for the "cross-module" invariant. You are the PROBABILISTIC
proposer; the co-located `deterministic/check-cross-module.py` GUARANTEES after you. Iterate until PASS (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A single `MUST` normative statement (invariant, no exception).
- Only legal cross-module imports (ports, shared contracts, module DI, shared-infra exceptions); every other import of another module is forbidden.
- Declare its gate: connection-checker (whole-tree).
- One file, one topic. No placeholders, no MAY/ONLY-FOR.

## gate you must satisfy
- `deterministic/check-cross-module.py <rules/cross-module/cross-module.md>` PASS (exit 0).
