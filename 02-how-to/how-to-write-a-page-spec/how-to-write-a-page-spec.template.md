# How-To — Page Spec (fillable form)

> File: you fill in the real target path (canonical: `05-features/<feature>/pages/<page>/page.mdl`)
> Produced by: `how-to-write-a-page-spec.template.md`
> Level: L2 (declaration per page, in the owning project) — the language itself is L1 (akuri-dal)

Fill this form to produce a conforming **page-spec schema** (a `page.mdl` written in akuri-dal).
Do not delete sections; leave none empty. A filled form becomes an artifact when its
deterministic checker passes.

A page-spec is the SINGLE SOURCE OF TRUTH for ONE page: it declares which solution template
does the heavy lifting (`page.template`), the minor adjustments for setup and evolution
(`setup` identity + `enhancements` deltas), and the four-phase contract
(architecture → engineering → design → tests). It is a **delta** over the template: declare
only what differs; reference everything else by identifier.

## Fields

1. **page-identity** — `page.module` (owning module), `page.slug`, `page.stem` = `{module}-{slug}`,
   `page.instance` (destination instance, resolves in the project's instance-pool),
   `page.tier` (`real | sandbox | scratch`), `page.route`, `page.layout`, `page.access`.
   - _fill here_

2. **template** — `page.template`: the A2 solution-template id that does the heavy lifting
   (e.g. `only-body.dtm`, a `.dtm` in the project's `05-solution-templates/` registry).
   The template places structure; this spec supplies the deltas.
   - _fill here_

3. **setup** — the minor adjustments applied at creation: identity overrides, namespace,
   route, layout, i18n namespace, mock decision. This is the ONE-TIME delta (equivalent to
   migration `0001_init`).
   - _fill here_

4. **enhancements** — the ordered list of later deltas (equivalent to migrations `0002_…`):
   each entry is `{ref, action, payload}` where `ref` points into the template (section /
   field / component) and `action` is a migration operation (`add_field`, `add_section`,
   `change_token`, `add_i18n_key`, `set_page`, …). An empty list is valid for a fresh page.
   - _fill here_

5. **architecture** — the structure contract: `pageContainer.root` MUST be
   `ds-container role="page"`; containers, card, sections, components, and `forbidden`
   (substrings/callables that MUST NOT appear in the built page).
   - _fill here_

6. **engineering** — the wiring contract: `data` (DTO contract + endpoint), `engineering.state`
   (class, signals, computed, methods, submit), `engineering.dataService` (class, methods,
   mock switch, api-sdk contact), `engineering.session` (delegate).
   - _fill here_

7. **design** — the look-and-feel contract: `design.family`, spacing tokens
   (token-driven ONLY, `--ds-*`), surfaces, effects (optional, never functional), components.
   - _fill here_

8. **i18n** — the exact-text contract: namespace, langs (symmetric: every key in every lang),
   keys (en + es).
   - _fill here_

9. **tests** — the behavior-gate contract: `tests.unit` (target, file, `must` list),
   `tests.e2e` (spec, route, flows, mockMode), `tests.neverLiveBackend`, `tests.qa`.
   - _fill here_

10. **references** — external navigation: `{page, route, owner, when}` rows; `owner` is a
    reference (the owning module/feature), never re-specified here.
    - _fill here_

## Deterministic gate

- run `deterministic/check.py <artifact.mdl>` — exit 0 PASS / 1 FAIL. Probabilistic proposes;
  this guarantees (L1 rule 9).
- The gate verifies the four-phase contract in fixed order
  (architecture → engineering → design → tests), the reference resolution, the i18n symmetry,
  the fixed root shell, and that every declared `enhancements` action resolves against the
  template. A `page.mdl` that fails is not a page-spec — fix it (A2), never bend the builder (A3).

## Recipe (one line)

To author a page: pick the solution template (`page.template`), state the setup deltas and the
enhancement chain, fill the four-phase contract (architecture → engineering → design → tests),
and gate it with `deterministic/check.py` — the engine reproduces the page from this file alone.