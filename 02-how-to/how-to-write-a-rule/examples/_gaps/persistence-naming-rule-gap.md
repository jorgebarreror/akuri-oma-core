# Rule — Persistence naming (deliberately NON-conforming)

> File: examples/_gaps/persistence-naming-rule-gap.md

Deliberately non-conforming rule. It is rejected because the scope is left
empty and a placeholder remains — the failures the gate rejects.

## Fields

1. **level** — the level of authority that owns the rule
   - L3 (tech-stack).

2. **category** — transversal | specific + the instance/technology it governs
   - specific — persistence layer.

3. **scope** — the set of cases it covers and what it does NOT cover
   - _fill here_

4. **normative** — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
   - Persistence table identifiers use lower_snake_case. — MUST

5. **deterministic** — co-located deterministic/check-persistence-naming.py
   - Co-located checker globs the schema and exits 0 on PASS.

6. **probabilistic** — co-located probabilistic/propose-persistence-naming.md
   - Co-located proposer fills identifiers, then gates.

7. **map** — canonical audit rule(s) that own this guarantee
   - naming invariant.

## Deterministic gate
- run `deterministic/check.py <artifact>` — expected FAIL (empty scope).