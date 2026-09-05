# Rule — Persistence table identifiers use lower_snake_case

> File: examples/_conforming/persistence-naming-rule.md
> Produced by: `how-to-write-a-rule.template.md`
> Level: L3

Fill this form to produce a conforming rule artifact.

## Fields

1. **level** — the level of authority that owns the rule
   - L3 (tech-stack): the naming convention for a declared persistence implementation.

2. **category** — transversal | specific + the instance/technology it governs
   - specific — governs the persistence layer of the declared data-store instance.

3. **scope** — the set of cases it covers and what it does NOT cover
   - Covers physical table identifiers in the persistence schema.
   - Does NOT cover column identifiers, generated clients, or session-local storage.

4. **normative** — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
   - Persistence table identifiers use lower_snake_case, singular, and carry the owning module prefix. — MUST

5. **deterministic** — co-located deterministic/check-persistence-naming.py
   - Co-located `deterministic/check-persistence-naming.py` globs the schema and exits 0 PASS / 1 FAIL on any violation.

6. **probabilistic** — co-located probabilistic/propose-persistence-naming.md
   - Co-located `probabilistic/propose-persistence-naming.md` proposes identifiers, then gates on the checker.

7. **map** — canonical audit rule(s) that own this guarantee
   - Mapped to the naming invariant in the persistence audit battery.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).