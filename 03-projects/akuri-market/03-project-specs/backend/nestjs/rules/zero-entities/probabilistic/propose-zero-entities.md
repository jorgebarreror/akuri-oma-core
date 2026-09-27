# Proposer — Rule "zero-entities"

Your job: PROPOSE the normative statement for the "zero-entities" invariant. You are the PROBABILISTIC
proposer; the co-located `deterministic/check-zero-entities.py` GUARANTEES after you. Iterate until PASS (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A single `MUST` normative statement (invariant, no exception).
- Controllers trade only DTOs; domain entities never cross the controller boundary.
- Declare its gate: structure-checker (controller).
- One file, one topic. No placeholders, no MAY/ONLY-FOR.

## gate you must satisfy
- `deterministic/check-zero-entities.py <rules/zero-entities/zero-entities.md>` PASS (exit 0).
