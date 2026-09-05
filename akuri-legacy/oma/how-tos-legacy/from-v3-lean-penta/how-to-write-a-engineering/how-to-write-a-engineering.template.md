# Engineering — Fillable Form (template)

> File: you fill in the real target path (canonical: `05-features/<feature>.engineering.md`)
> Produced by: `how-to-write-a-engineering.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **realizes-architecture** — realizes, never contradicts, the architecture doc
   - _fill here_

2. **how-it-works** — per functionality: full cycle, concrete logic, exact validation, glue/decoupling
   - _fill here_

3. **tests** — per functionality: unit tests + e2e; none without a test row
   - _fill here_

4. **bottom-up** — verifies every placed element exists, is wired, traces back
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
