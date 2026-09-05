# Build — Fillable Form (template)

> File: you fill in the real target path (canonical: `05-features/<feature>.build.md`)
> Produced by: `how-to-write-a-build.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **ladder** — ordered steps analyze->scaffold->generate->connect->test, mapped to the tech build battery
   - _fill here_

2. **rule-bricks** — each step names its rule bricks and their deterministic checkers
   - _fill here_

3. **gated** — each step runs the co-located check-*.py on what it produced
   - _fill here_

4. **functionalities** — the ladder builds every functionality's vertical chain top-down
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
