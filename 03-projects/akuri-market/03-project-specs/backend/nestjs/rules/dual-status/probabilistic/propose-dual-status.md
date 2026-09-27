# Proposer — Rule "dual-status"

Your job: PROPOSE the normative statement for the "dual-status" invariant. You are the PROBABILISTIC
proposer; the co-located `deterministic/check-dual-status.py` GUARANTEES after you. Iterate until PASS (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A single `MUST` normative statement (invariant, no exception).
- recordStatus and workflowStatus are two orthogonal axes, never one status; bare 'status' forbidden as public name.
- Declare its gate: structure-checker + test.
- One file, one topic. No placeholders, no MAY/ONLY-FOR.

## gate you must satisfy
- `deterministic/check-dual-status.py <rules/dual-status/dual-status.md>` PASS (exit 0).
