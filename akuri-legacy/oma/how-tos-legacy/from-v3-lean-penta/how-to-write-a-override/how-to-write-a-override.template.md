# Override — Fillable Form (template)

> File: you fill in the real target path (canonical: `<the override doc>`)
> Produced by: `how-to-write-a-override.template.md`
> Level: any

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **base-rule** — the exact strict rule directed (document + rule line)
   - _fill here_

2. **scope** — which cases it covers and what it does NOT
   - _fill here_

3. **reason** — why the strict rule cannot apply
   - _fill here_

4. **directed-rule** — the replacement behavior, one MUST line
   - _fill here_

5. **metadata** — author, date, review date, level of authority
   - _fill here_

6. **not-global** — explicit: does not rescind the base rule globally
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
