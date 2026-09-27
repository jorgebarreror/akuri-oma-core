# Proposer — post-to-backend

Propose a how-to that wires the front→back WRITE path end to end: a dumb section calls the
state submit action, the state sets submitting and calls the data service, the data service calls
the api-sdk write (create/update/delete), and the section renders feedback from signals only.

- The sending section calls a state action (submitCreate/submitUpdate/submitDelete); it never touches the sdk. — MUST
- Payload is a typed model; the section builds it from its own form signals. — MUST
- Each WRITE submit path: submitting=true → data.{create,update,delete} → map response → submitted=true → refresh; error mapped. — MUST
- Feedback (submitting/submitted/submitError) rendered from signals only. — MUST
- Writes use api-sdk write methods, never a load method (api-sdk-load-post-pattern). — MUST

The how-to MUST carry a `> File:` header, purpose, architecture, engineering MUSTs,
preconditions (root/instance/app-root/page are INPUT), steps, a deterministic gate, and how it
is invoked. Deterministic builder: `deterministic/build.py`.
