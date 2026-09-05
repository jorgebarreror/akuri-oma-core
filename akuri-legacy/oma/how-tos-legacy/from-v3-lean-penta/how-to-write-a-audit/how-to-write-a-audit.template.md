# Audit — Fillable Form (template)

> File: you fill in the real target path (canonical: `05-features/<feature>.audit.md`)
> Produced by: `how-to-write-a-audit.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **ladder** — the ordered deterministic rules that VERIFY the feature, mirroring the build ladder
   - _fill here_

2. **per-functionality** — report compliance per functionality; a chain failing any brick fails the functionality
   - _fill here_

3. **legacy-audit** — audit an external prototype honestly, element by element
   - _fill here_

4. **refactor** — the refactor strategy: build a NEW correct version from legacy intent
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
