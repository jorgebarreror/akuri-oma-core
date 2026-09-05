# Project Manifest — ACME Notes (deliberately NON-conforming)

> File: examples/_gaps/acme-notes-manifest-gap.md

This is a deliberately non-conforming manifest. It is rejected by
`deterministic/check.py` because one field is left empty and a placeholder
is left behind. Used to show the failures the gate rejects.

## Fields

1. **purpose** — one sentence: what the project IS
   - _fill here_

2. **scope-includes** — what it covers
   - Account creation.
   - Short text notes.

3. **scope-excludes** — what it explicitly does NOT cover
   - _fill here_

4. **features** — derived from purpose within scope
   - FP-AUTH.
   - FP-NOTES.

5. **references** — the docs/groups that govern this manifest
   - metamodel, methodology.

## Deterministic gate
- run `deterministic/check.py <artifact>` — expected FAIL (empty purpose, empty scope-excludes).