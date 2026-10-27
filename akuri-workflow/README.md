# akuri-workflow

A **skills capability** for Akuri-OMA that drives the work layer end to end:

```
/backlog  →  /ficha  →  /story-verify  →  /manual-protocol
  the list    one item     the evidence      the human run
```

It is a capability, not a pack and not a second method. The method (R-W1…R-W19,
the ficha, `check.py start|scope|done`) lives in the work layer; this capability
is the guided surface over it.

## Skills

| Skill | What it does | What it never does |
|---|---|---|
| `akuri-backlog` | Turns an idea into a vertical backlog of stories and tasks in the project corpus. | Invent requirements, use numeric priority, write fichas. |
| `akuri-ficha` | Takes **one** selected item and writes the `en-curso.md` ficha (five parts, frontmatter, DoR) and runs `check.py start`. | Write code, start building before human approval, commit. |
| `akuri-story-verify` | Maps every AC to a test or a signed manual protocol, runs `check.py scope` and `check.py done`, requires the security review. | Weaken a gate, self-review, commit. |
| `akuri-manual-protocol` | Writes the manual protocol and administers it to the navigator one step at a time. | Start or probe the app, automate the human step, commit. |

All four are **manual**: the navigator invokes them; the model never starts the
flow on its own (`opencode/autoinvoke: "false"`).

## The method it drives

| Artifact | Path | Life |
|---|---|---|
| Backlog (the list) | `<repo>/.akuri/backlog.md` or the declared corpus | persistent |
| Ficha `en-curso.md` | `<repo>/.akuri/en-curso.md` | ephemeral |
| Manual protocol | `<repo>/.akuri/work/manual/<id>.md` | durable evidence |

Commands, from the project:

```bash
python3 .akuri/tools/check.py --repo . start    # Definition of Ready
python3 .akuri/tools/check.py --repo . scope    # branch + diff inside scope
python3 .akuri/tools/check.py --repo . done     # re-executed evidence + closure
```

The capability **points to** these gates; it does not copy them. A project that
adopts the work layer copies `work/p2-kit/` into `<repo>/.akuri/tools/`.

## Adapting hola-ai to Akuri-OMA

`hola-ai` (`backlog → story → pair`) is the source of the flow and of the
measurable rules. What changed:

- **Artifacts, not prompts.** The backlog, the ficha and the evidence are files.
- **Gates, not discipline.** `check.py start/scope/done` decide; the skill only
  guides.
- **Story vs task.** Technical work is a `task`, never a disguised story.
- **No priority.** Order is data; dependency is `depends_on`.
- **Walking skeleton** is exactly one story on greenfield, zero on brownfield.
- **The eight layers** of the slice must exist with evidence or `N/A` with a
  reason; omission is not `N/A`.
- **Manual verification is declared ex ante** and signed; the agent never runs
  the app.
- **No `CLAUDE.md` memory.** A project decision becomes a rule in `.akuri/rules/`.
- **No tracker.** The corpus is colocalized and versioned.
- **Two roles, one model per role, clean-context review.** The agent proposes;
  the human commits.

See `PROVENANCE.md` for the upstream mapping.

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
