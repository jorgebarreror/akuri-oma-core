# Architecture — Fillable Form (template)

> File: you fill in the real target path (canonical: `05-features/<feature>.architecture.md`)
> Produced by: `how-to-write-a-architecture.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **what-points** — restate the WHAT in one line, pointing to the conceptual doc
   - _fill here_

2. **placement** — placement per layer table with element-ids
   - _fill here_

3. **structure** — folder/module layout following the tech-spec
   - _fill here_

4. **vertical-trace** — every functionality placed per layer (top-down); none unplaced
   - _fill here_

5. **data-model** — the data model
   - _fill here_

6. **tests-placement** — tests-to-be-written (placement only)
   - _fill here_

7. **markers** — uses MUST / MAY / ONLY-FOR; never judges 'works'
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
