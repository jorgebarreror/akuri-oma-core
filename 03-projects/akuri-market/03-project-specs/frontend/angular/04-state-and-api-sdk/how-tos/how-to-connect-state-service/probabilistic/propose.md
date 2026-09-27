# Proposer — connect-state-service

Propose a how-to that fills the page's `business/state/<page>.state.service.ts` shell with the
page lifecycle: consume ONLY the page data service, expose data/loading/error/submitting/outcome
signals, trigger the PRIMARY LOAD on init (constructor/effect), reuse the transition for
SECONDARY LOAD + refresh, and expose the WRITE submit paths (create/update/delete).

- State service imports ONLY the data service + models; NEVER the api-sdk, NEVER raw HttpClient. — MUST
- PRIMARY LOAD on init; loading=true → data call → data/error → loading=false. — MUST
- Same transition for secondary loads (api-sdk-load-post-pattern). — MUST
- Each WRITE use case (create/update/delete) has its own submit path: validate → submitting=true → data call → success/error + refresh. — MUST
- Signals readonly; error mapping private helper. — MUST
- Identical logic mock vs real (isMock lives in the data service). — MUST

The how-to MUST carry a `> File:` header, purpose, architecture, engineering MUSTs,
preconditions (root/instance/app-root/page are INPUT), steps, a deterministic gate, and how it
is invoked. Deterministic builder: `deterministic/build.py`.
