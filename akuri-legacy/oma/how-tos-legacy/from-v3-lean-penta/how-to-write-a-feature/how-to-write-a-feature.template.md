# Feature — Fillable Form (template)

> File: you fill in the real target path (canonical: `05-features/<feature>.md`)
> Produced by: `how-to-write-a-feature.template.md`
> Level: L2

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **purpose** — the capability the user/system acquires, in one sentence
   - _fill here_

2. **capabilities** — functional prose, no rules syntax, no technology
   - _fill here_

3. **boundaries** — what it does NOT cover + owning feature for each
   - _fill here_

4. **functionalities** — the full vertical decomposition table (mandatory)
   - _fill here_

5. **full-cycle-foreshadow** — each functionality's persistence->backend->frontend->back in functional prose
   - _fill here_

6. **references** — owning tech-stack elements, rules, other docs
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
