---
name: akuri-backlog
description: Turn an idea or a feature into an Akuri-OMA backlog of vertical user stories and tasks. Use when starting a feature, when the backlog is missing or stale, or when the navigator asks to slice work. Splits only what the navigator states, asks one question at a time with a suggested answer, asks the four expensive-to-change decisions without designing them, enforces a real actor, vertical slices, one walking skeleton, 10-15 items and order plus depends_on (never priority), and writes the list to the project corpus, not a tracker. Writes no code and commits nothing. Triggers: backlog, crear backlog, historias de usuario, user stories, slice, rebanar, walking skeleton, planificar feature, desglosar.
triggers:
  - backlog
  - crear backlog
  - historias de usuario
  - user stories
  - slice
  - rebanar
  - walking skeleton
  - planificar feature
  - desglosar
license: MIT
metadata:
  origin: hola-ai + akuri-oma
  adapted-by: akuri-oma
  upstream: nschurmann/hola-ai@8601ef5
  opencode/autoinvoke: "false"
---

# akuri-backlog — slice the work, do not invent it

The navigator brings the requirements; you order and slice them. Start only when
the navigator invokes this skill. This phase produces a list, never code, never
a ficha, never a commit.

## Read the resolved context first

Inspect the project corpus before asking anything:

- `.akuri/00-manifest/` — purpose, scope, boundaries.
- `.akuri/01-tech-stack/` — the real stack and the pack chosen per technology.
- `.akuri/02-instance-pool/` — where each instance lives.
- `.akuri/rules/` and `.akuri/rulesets/` — local invariants the backlog must not contradict.
- The feature contract: `docs/epics/<epic>/transversal-*.md` **or** `05-features/<feature>/` (the project declares one form).
- The existing backlog (`.akuri/backlog.md` or the declared corpus root).

When the harness exposes the engine, resolve context with `oma_context`,
`oma_select` or `oma_instances` before reading files. Do not guess the stack or
the pack.

## Conversation

1. Listen to the idea. If something is unclear, ask. One question at a time, and
   propose your suggested answer with it.
2. Greenfield only: agree the stack. Never the architecture or the implementation.
3. Ask whether these expensive-to-change decisions apply. Ask, do not design:
   - multi-tenant or multi-organization
   - permissions or roles model
   - offline or sync
   - multi-language or multi-currency
4. Propose the backlog. The navigator adjusts it.

## The model: story and task

- A **story** names a real actor, declares value and cuts through every layer
  (persistence, backend, frontend, ux). A story is never "set up the database" or
  "create the user model".
- Technical work with no user value is a **task** (refactor, ops, tooling, data).
  It is typed `tarea`, never disguised as a story. The infrastructure is built
  inside the first story that needs it.
- The backlog is the persistent list; the detail of an item is the **ficha**
  `.akuri/en-curso.md`, created later by `akuri-ficha` when the navigator selects
  it. Do not write fichas here.

## Rules

- **Do not invent requirements.** Only split what the navigator stated. A gap is
  a question, not a fill.
- **Vertical, never by layer.** Each story traverses the layers it needs.
- **10-15 items maximum.** Better to add than to cut.
- **One line per item.** No acceptance criteria, no technical detail, no
  estimates, no priority numbers.
- **Order is data; dependency is a constraint.** Use the list order and
  `depends_on` / `Requiere: #N` only when an item makes no sense without another.
  Never a numeric priority.
- **Walking skeleton.** Exactly one story is the smallest usable end to end
  (greenfield); zero on brownfield. Mark it in the item (for example
  `Origen: walking skeleton`), never with a numeric priority.
- **Real actor.** The actor is never the developer, the system, the database or
  the backend.
- **No tracker.** The corpus is versioned and colocated; do not send the items to
  an external tracker and do not create `CLAUDE.md` as flat memory.

## Output

Write the list to the project corpus, normally `.akuri/backlog.md`:

```markdown
<!-- BACKLOG — the full list. An item is worked when the navigator selects it;
     then .akuri/en-curso.md is created. -->

| Id | Tipo | Estado | Elemento | Origen |
|---|---|---|---|---|
| US-1 | historia | Pendiente | As a <actor>, I want <action>, so that <benefit> | walking skeleton |
| W-2 | tarea | Pendiente | <technical work with no user value> | <reason> |
```

States are `Hecho | Parcial | Pendiente`. The stack, the expensive decisions and
the feature boundaries belong to the feature contract or the manifest, never to
a flat memory file.

## Handoff

When the navigator selects one item, invoke `akuri-ficha` with that item. Do not
start the detail here.

## Report

```
BACKLOG: <n> item(s) — <s> story(ies), <t> task(s)
WALKING SKELETON: <id or none>
EXPENSIVE DECISIONS: <the ones that apply, or none>
NEXT: select one item and run akuri-ficha
```
