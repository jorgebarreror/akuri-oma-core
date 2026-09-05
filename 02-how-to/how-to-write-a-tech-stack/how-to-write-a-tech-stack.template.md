# Tech Stack — Fillable Form (template)

> File: you fill in the real target path (canonical: `01-tech-stack/<layer>/<tech>/<tech>-<major>.md`)
> Produced by: `how-to-write-a-tech-stack.template.md`
> Level: L3

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **technology** — the implementation actually used (element-id), never the generic engine
   - _fill here_

2. **major-version** — real version read from the repo
   - _fill here_

3. **layer** — persistence | backend | frontend
   - _fill here_

4. **scope-role** — what this technology is FOR
   - _fill here_

5. **capabilities** — what features may rely on it providing
   - _fill here_

6. **depends-on** — dependency registry
   - _fill here_

7. **canonical-files** — the technology-native file inventory (whitelist)
   - _fill here_

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
