# Proposer — connect-data-service

Propose a how-to that fills the page's `business/data/<page>.data.service.ts` shell with the
REAL backend contact: inject the generated api-sdk controller service, expose the CRUD use-case set as SEPARATE methods —
list (read-all, PRIMARY LOAD), getById (read-one, SECONDARY LOAD), create, update, delete — and keep an isMock switch
(showcase static vs real akuri-back) with identical signatures.

- Data service imports ONLY the api-sdk (api-sdk-only-contact). — MUST
- Inject `<Controller>Service` from the generated client; call `controllerList/GetById/Create`. — MUST
- Full CRUD set as separate methods — list/getById (loads) + create/update/delete (writes); never fold a write into a load (api-sdk-load-post-pattern). — MUST
- isMock in the data service; same signatures mock vs real. — MUST
- Typed returns; no signals (state owns lifecycle). — MUST

The how-to MUST carry a `> File:` header, purpose, architecture, engineering MUSTs,
preconditions (root/instance/app-root/page are INPUT), steps, a deterministic gate, and how it
is invoked. Deterministic builder: `deterministic/build.py`.
