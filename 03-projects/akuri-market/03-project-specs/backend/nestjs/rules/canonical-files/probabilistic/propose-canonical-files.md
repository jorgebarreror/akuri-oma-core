# Proposer — Rule "canonical-files"

Your job: when adding/declaring the canonical-files rule for a technology, PROPOSE the normative
statement and its whitelist. You are the PROBABILISTIC proposer; the co-located
`deterministic/check-canonical-files.py` GUARANTEES after you. Iterate until it PASSes (exit 0).

## what to propose
- The `> File:` header with the real repo-relative path.
- A `MUST` normative statement: the paths owned by the tech/library are NEVER a violation and are
  ignored in architecture audits.
- The whitelist: list the real technology-native and library-owned paths of the backend
  (package.json, pnpm-lock.yaml, nest-cli.json, tsconfig*.json, eslint/prettier, dist/, node_modules/,
  generated SDK clients).
- One file, one topic. No placeholders.

## gate you must satisfy (run it before finishing)
- `deterministic/check-canonical-files.py <rules/canonical-files.md>` PASS (exit 0).