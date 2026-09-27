# Proposer — Rule "no-put"

Your job: PROPOSE the normative statement for the "no-put" invariant. You are the PROBABILISTIC
proposer; the co-located `deterministic/check-no-put.py` GUARANTEES after you. Iterate until PASS (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A single `MUST` normative statement (invariant, no exception).
- Only PATCH; PUT is forbidden.
- Declare its gate: connection-checker (endpoint).
- One file, one topic. No placeholders, no MAY/ONLY-FOR.

## gate you must satisfy
- `deterministic/check-no-put.py <rules/no-put/no-put.md>` PASS (exit 0).
