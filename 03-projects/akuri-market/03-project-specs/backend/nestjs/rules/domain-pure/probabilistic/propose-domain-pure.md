# Proposer — Rule "domain-pure"

Your job: PROPOSE the normative statement for the "domain-pure" invariant. You are the PROBABILISTIC
proposer; the co-located `deterministic/check-domain-pure.py` GUARANTEES after you. Iterate until PASS (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A single `MUST` normative statement (invariant, no exception).
- Domain entities carry zero external dependencies (no framework, no HTTP, no Data Connect).
- Declare its gate: structure-checker + connection-checker.
- One file, one topic. No placeholders, no MAY/ONLY-FOR.

## gate you must satisfy
- `deterministic/check-domain-pure.py <rules/domain-pure/domain-pure.md>` PASS (exit 0).
