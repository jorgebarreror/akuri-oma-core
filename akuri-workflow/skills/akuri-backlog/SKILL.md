---
name: akuri-backlog
description: Turn an idea or a set of epics into an Akuri-OMA backlog of vertical user stories and tasks — one backlog per domain under docs/epics/<domain>/backlog-<domain>.md plus an optional cross-cutting delivery backlog. Use when starting a feature, when the epics exist and the backlog is missing or stale, or when the navigator asks to slice work. Splits only what the navigator states, asks one question at a time with a suggested answer, asks the four expensive-to-change decisions without designing them, enforces a real actor, vertical slices, one walking skeleton, frontend-first stories (persistence, frontend connection, seed, manual protocol), 10-15 items per epic, Prioridad P0-P2, Estado Hecho/Parcial/Pendiente, Criterios/Brecha/Evidencia and depends_on, and writes corpus documents, not a tracker. Runs check.py backlog. Writes no code and commits nothing. Triggers: backlog, crear backlog, historias de usuario, user stories, slice, rebanar, walking skeleton, planificar feature, desglosar.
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
the navigator invokes this skill. This phase produces corpus documents, never
code, never a ficha, never a commit.

## Read the resolved context first

Inspect the project corpus before asking anything:

- `.akuri/00-manifest/` — purpose, scope, boundaries.
- `.akuri/01-tech-stack/` — the real stack and the pack chosen per technology.
- `.akuri/02-instance-pool/` — where each instance lives.
- `.akuri/rules/` and `.akuri/rulesets/` — local invariants the backlog must not contradict.
- The epics: `.akuri/docs/epics/<domain>/README.md` and
  `transversal-<domain>.md` (or `05-features/<feature>/`, if the project declares
  that form).
- Any prior frontend: Angular/Next/HTML pages, the design system, a prototype.
- The existing backlogs, if any.

When the harness exposes the engine, resolve context with `oma_context`,
`oma_select` or `oma_instances` before reading files. Do not guess the stack or
the pack.

## Precondition: the epics and their contracts exist

A backlog is sliced **inside** an epic. Each epic is a domain (auth, billing,
lms, files…) with a `feature_ready` transversal (R-W5): six decisions,
boundaries and cells. If the epic or its contract is missing, stop and build it
with the documentation constructor (`doc_build` + `doc_check`, or the project's
equivalent) or ask the navigator. Never invent the contract inside the backlog,
and never emit items whose ambiguity is hidden in a one-line story.

## Frontend-first

When a prior visual design exists (Angular, Next, HTML/CSS/JS), the backlog's
unit is **the functionality the frontend requires**, not a layer:

- Start from the real pages, flows and components, and name the actor and the
  value the screen delivers.
- Each story is end to end: persistence, the connection the frontend consumes,
  the seed data the test needs, and the manual protocol that proves the screen.
  Those become the layered ficha later; the backlog states the criteria and the
  evidence, not the implementation.
- Evidence points to real paths (`app/src/app/modules/<domain>/...`).
- The walking skeleton is the first frontend-visible flow of the domain.

## The epics and their backlogs

```
<corpus>/
├── README.md                       # corpus index
├── backlog-entrega.md              # cross-cutting delivery work (when it exists)
└── epics/
    ├── README.md                   # index: domains, backlog, transversal, scope
    └── <domain>/
        ├── README.md               # epic index
        ├── transversal-<domain>.md # the contract
        └── backlog-<domain>.md     # this skill's output
```

- One backlog per epic/domain. Never a single monolithic table.
- Work that crosses domains (seed, deep tests, contract, hardening, cutover,
  observability) goes to `backlog-entrega.md`, not into a domain.
- One epic file set: index + transversal + backlog; domain name = folder name.

## The document contract

Frontmatter:

```yaml
---
file: backlog-<domain>.md
doc-type: BACKLOG
level: L3
area: A3
position: 1
title: BACKLOG_<DOMAIN>
summary: <one or two lines: what this backlog orders and its real state>
epic: <domain>
project: <project>
corpus-root: <relative corpus root>
idioma: es | en
---
```

Body: five chapters, in this order:

1. `## CHAPTER 1: PURPOSE & USE MODES` with `### SECTION 01-PURPOSE` and
   `### SECTION 02-USE-MODES` (`USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.`).
2. `## CHAPTER 2: ROLES` — a table of actor → need.
3. `## CHAPTER 3: HISTORIAS` — sections by sub-domain; one block per story.
4. `## CHAPTER 4: FUERA DE ALCANCE`.
5. `## CHAPTER 5: EVALUATION & CLOSING` — evaluation and `REPORT verdict`.

One story block:

```markdown
#### US-<DOM>-01 · <short title>
**Prioridad:** P0 · **Estado:** Pendiente
**Como** <real actor> **quiero** <action> **para** <benefit>.
- Criterios: <verifiable observable results, separated by semicolons>
- Brecha: <what the current code lacks>        <!-- required unless Hecho -->
- Evidencia: <real paths, commands or documents>
```

- `Prioridad` is P0 (the app does not operate or cannot be verified), P1
  (needed to operate comfortably) or P2 (deferrable). It is contract data, not
  a work order; `depends_on` still expresses real dependencies.
- `Estado` is `Hecho | Parcial | Pendiente` and reflects the code **now**, not
  the intention.
- Technical work with no user value is a `task`, typed `W-<DOM>-NN`, never
  disguised as a story.
- Criterios are the acceptance criteria in prose; `Brecha` is mandatory for
  `Parcial` and `Pendiente`; `Evidencia` is never empty.

## Rules

- **Do not invent requirements.** Only split what the navigator stated. A gap is
  a question, not a fill.
- **No contract, no backlog.** If the epic transversal is absent or not
  `feature_ready`, stop (R-W5).
- **Vertical, never by layer.** Each story traverses the layers it needs.
- **Frontend-first when a UI exists.** The screen is the unit; the layers are
  the implementation of that unit.
- **10-15 items per epic.** Better to add than to cut; cross-cutting work goes
  to the delivery backlog.
- **One walking skeleton per greenfield epic.** Mark it in the story
  (`**Origen:** walking skeleton`), never with a numeric priority.
- **Real actor.** Never the developer, the system, the database or the backend.
- **No tracker.** The corpus is versioned and colocated; do not create
  `CLAUDE.md` as flat memory.
- **One document per domain.** Do not duplicate the same story id across
  backlogs.

## Gate

After writing the documents, run the deterministic gate:

```bash
python3 .akuri/tools/check.py --repo . backlog
```

It validates the frontmatter, the five chapters, the story block, P0-P2, the
Estado, Criterios/Evidencia/Brecha and duplicate ids across backlogs. If it
fails, fix the document, never the gate.

## Handoff

When the navigator selects one item, invoke `akuri-ficha` with that item. Do not
start the detail here.

## Report

```
BACKLOG: <n> domain backlog(s) + <delivery yes/no> — <n> item(s)
EPICS: <domains>
WALKING SKELETON: <id or none>
PRIORITY: P0 <n>, P1 <n>, P2 <n>
GATE: PASS | FAIL (<codes>)
NEXT: select one item and run akuri-ficha
```
