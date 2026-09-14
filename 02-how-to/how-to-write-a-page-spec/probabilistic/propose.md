# Proposer — Page Spec (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `page.mdl` page-spec schema for a page. Load the how-to form
(`how-to-write-a-page-spec.template.md`), the akuri-dal language definition
(`akuri-dal/03-grammar.md` in the owning project), and the L1..L5 docs that govern it
(rule 10: only what governs).

> Author a conforming page-spec schema. Target artifact:
> `05-features/<feature>/pages/<page>/page.mdl` (L2, per page). Fill every field; leave none
> empty; write in English, short, precise, non-contradictory.
>
> - `page-identity` — module, slug, stem (= {module}-{slug}), instance (from the instance-pool),
>   tier, route, layout, access
> - `template` — the A2 solution-template id from the project's `05-solution-templates/`
>   registry (e.g. `only-body.dtm`); the template does the heavy lifting
> - `setup` — the ONE-TIME minor adjustments (namespace, route, layout, mock decision);
>   the delta applied at creation
> - `enhancements` — the ordered list of later deltas; each `{ref, action, payload}` where
>   `action` is a migration operation (`add_field`, `add_section`, `change_token`,
>   `add_i18n_key`, `set_page`, ...). Empty list is valid for a fresh page
> - `architecture` — `pageContainer.root` MUST be `ds-container role="page"`; containers,
>   card, sections, components, forbidden
> - `engineering` — `data` (DTO contract + endpoint), `engineering.state` (class, signals,
>   computed, methods, submit), `engineering.dataService` (class, methods, mock switch,
>   api-sdk contact), `engineering.session`
> - `design` — family, spacing tokens (token-driven ONLY, `--ds-*`), surfaces, effects
>   (optional, never functional), components
> - `i18n` — namespace, langs (symmetric), keys (en + es)
> - `tests` — `tests.unit` (target, file, must), `tests.e2e` (spec, route, flows, mockMode),
>   `tests.neverLiveBackend`, `tests.qa`
> - `references` — `{page, route, owner, when}` rows; `owner` is a reference, never
>   re-specified
>
> After filling, run `deterministic/check.py <page.mdl>`; iterate until PASS; report the exit code.
> The gate FAILs on a missing block, a phase-order violation, a wrong root shell, or a
> placeholder — fix the schema (A2), never bend the builder (A3).