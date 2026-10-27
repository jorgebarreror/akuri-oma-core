# akuri-workflow

A **skills capability** for Akuri-OMA that drives the work layer end to end:

```
/backlog  →  /ficha  →  /story-verify  →  /manual-protocol
 backlog per   one item     the evidence      the human run
 epic/domain   + history        + history        + audit
```

It is a capability, not a pack and not a second method. The method (R-W1…R-W21,
the ficha, the history, `check.py start|backlog|scope|history|done`) lives in the
work layer; this capability is the guided surface over it.

## Skills

| Skill | What it does | What it never does |
|---|---|---|
| `akuri-backlog` | Turns the epics into one OMA backlog per domain (`docs/epics/<domain>/backlog-<domain>.md`) plus an optional delivery backlog, frontend-first, with P0-P2, Estado, Criterios, Brecha and Evidencia. | Invent requirements, use one monolithic list, write fichas. |
| `akuri-ficha` | Takes **one** selected item, opens its durable history entry, writes the `on-course.md` ficha (five parts, frontmatter, DoR) and runs `check.py start`. | Write code, start building before human approval, commit. |
| `akuri-story-verify` | Maps every AC to a test or a signed manual protocol, closes the history entry (report with every attempt), runs `check.py scope|history|done`, requires the security review. | Weaken a gate, self-review, commit. |
| `akuri-manual-protocol` | Writes the manual protocol, administers it one step at a time and records the audited manual test in the history. | Start or probe the app, automate the human step, commit. |

All four are **manual**: the navigator invokes them; the model never starts the
flow on its own (`opencode/autoinvoke: "false"`).

## The method it drives

| Artifact | Path | Life |
|---|---|---|
| Backlog per epic/domain | `<corpus>/docs/epics/<domain>/backlog-<domain>.md` | persistent |
| Delivery backlog | `<corpus>/docs/backlog-entrega.md` | persistent |
| Ficha `on-course.md` | `<repo>/.akuri/on-course.md` | ephemeral |
| Manual protocol | `<repo>/.akuri/work/manual/<id>.md` | durable evidence |
| History entry | `<repo>/.akuri/history/<epic>/<id>-<slug>/` | durable: on-course + report + protocol + audited manual test |

Commands, from the project:

```bash
python3 .akuri/tools/check.py --repo . start    # Definition of Ready
python3 .akuri/tools/check.py --repo . backlog  # one backlog per epic, OMA format
python3 .akuri/tools/check.py --repo . scope    # branch + diff inside scope
python3 .akuri/tools/check.py --repo . history  # durable record of the item
python3 .akuri/tools/check.py --repo . done     # re-executed evidence + closure
```

The capability **points to** these gates; it does not copy them. A project that
adopts the work layer copies `work/p2-kit/` into `<repo>/.akuri/tools/`.

## Adapting hola-ai to Akuri-OMA

`hola-ai` (`backlog → story → pair`) is the source of the flow and of the
measurable rules. What changed:

- **Artifacts, not prompts.** The backlog, the ficha and the evidence are files.
- **Gates, not discipline.** `check.py start/backlog/scope/history/done` decide;
  the skill only guides.
- **Story vs task.** Technical work is a `task`, never a disguised story.
- **Priority is contract data.** `Prioridad` P0-P2 per epic; order and
  `depends_on` still express sequencing and real dependencies.
- **Walking skeleton** is exactly one story on greenfield, zero on brownfield.
- **The eight layers** of the slice must exist with evidence or `N/A` with a
  reason; omission is not `N/A`.
- **Manual verification is declared ex ante** and signed; the agent never runs
  the app.
- **No `CLAUDE.md` memory.** A project decision becomes a rule in `.akuri/rules/`.
- **No tracker.** The corpus is colocalized and versioned: one backlog per
  epic/domain, nothing monolithic.
- **The record survives the ficha.** Opening an item creates
  `.akuri/history/<epic>/<id>-<slug>/`; closing it completes the report, the protocol
  and the audited manual test. Failed attempts are kept.
- **Two roles, one model per role, clean-context review.** The agent proposes;
  the human commits.

See `PROVENANCE.md` for the upstream mapping.

## Pilot notes (2026-10-27)

The four skills were exercised end to end on `sandbox/pilot-tasks` (US-1 closed
with evidence, protocol and history). The run drove the current design:

- **One backlog per epic/domain** in the OMA document format (`doc-type:
  BACKLOG`, P0-P2, Estado, Criterios, Brecha, Evidencia), not a table.
- **History from open to close** in `.akuri/history/<epic>/<id>-<slug>/`: on-course,
  report with every attempt, protocol and audited manual test.
- **`on-course.md`** replaced `en-curso.md` (hard rename in the gates and fixtures).
- **Frontend-first**: when a UI exists, the story is the functionality the screen
  requires, with persistence, connection, seed and manual protocol.
- **Pilot fixes kept:** `-uall` for untracked files, `__pycache__` ignored,
  `.akuri/work/manual/` and `.akuri/history/` exempt, tests counted apart from
  the 50-line budget, D09 seed/integral declared up front.

## Install

Declare the store (already the case in `~/.config/opencode/opencode.jsonc`):

```bash
export AKURI_CAPABILITY_DIRS=/mnt/PROJECTS/00-AKURI-OMA/capabilities
```

Project the skills into OpenCode (it only reads fixed skill directories):

```bash
python3 tools/sync-opencode-skills.py           # copy
python3 tools/sync-opencode-skills.py --check   # drift gate
python3 tools/sync-opencode-skills.py --remove  # remove only these skills
```

## Gates

The capability's own skills:

```bash
python3 tools/check-skills.py        # PASS/FAIL: names, description, triggers, capability.json
python3 tools/check-skills.py --json
```

The manual protocol of a story (run from this capability against a project):

```bash
python3 tools/check-manual-protocol.py --repo <repo>            # structure, M01-M09
python3 tools/check-manual-protocol.py --repo <repo> --signed   # signature required
python3 tools/run_fixtures.py                                    # 9/9 fixture cases
```

The story gates stay in the project: `.akuri/tools/check.py start|scope|done`.

## Boundaries

- These skills **guide**; they do not replace the deterministic gates. A skill
  never turns a FAIL into a PASS.
- No hooks, no auto-approval, no background process, no runtime execution:
  `agent builds, human runs`.
- English by default (A1 language directive); trigger phrases may include
  Spanish so the skill is selected from Spanish requests.
