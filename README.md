# akuri-oma-mcp

MCP server that exposes the **real** Akuri-OMA deterministic machinery as portable stdio MCP
tools. It is **not** tied to any agent harness — any MCP-capable host (Hermes, kilocode, opencode,
mimo-code, Claude Code, cursor, ...) mounts it by `command` + `args`.

It does NOT reimplement the methodology. It executes what already exists in the Akuri-OMA sources
of truth and returns the authoritative PASS/FAIL — the L1 rule 9 mapping (model proposes, tool
guarantees).

## Sources of truth (single, declared at start, never invented by the model)

| Root | Meaning | Default |
|---|---|---|
| `a1` | methodology (governs: directives, how-tos, pseudocode) | `/mnt/PROJECTS/00-AKURI-OMA/oma/system` |
| `a2` | specifications (declares: `01-methodologies` pointer, `02-technologies`, `03-projects` — RULES/RULESETs + gates) | `/mnt/PROJECTS/00-AKURI-OMA/oma/specifications` |
| `methodologies` | the general methodologies pack (data plugin) | `/mnt/PROJECTS/00-AKURI-OMA/oma/packs/methodologies` |
| `a3-invesnetwork` | real invesnetwork code (is-the-truth) | `/mnt/PROJECTS/AVATAR/INVESNETWORK/03-REPOS/invesnetwork-monorepo` |
| `a3-akurimarket` | real akuri-market code (is-the-truth) | `/mnt/PROJECTS/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo` |

Chain: **A1 governs → A2 declares → A3 builds/verifies.** On mismatch fix A2, never bend A3.
Override any root with env: `AKURI_OMA_A1_ROOT`, `AKURI_OMA_A2_ROOT`, `AKURI_OMA_A3_INVESNETWORK`,
`AKURI_OMA_A3_AKURIMARKET`, `AKURI_OMA_METHODOLOGIES_ROOT` (loaded from `.env` beside `server.py`).

## The new A2 structure (what changed)

A2 is now **`oma/specifications`**, split into three sections (all **pointers/registries**;
the content lives in `oma/packs/` data plugins discovered local-first):

- **`01-methodologies/`** — pointer to the **methodologies pack** (`oma/packs/methodologies`):
  general, technology-agnostic specifications (cybersecurity, risk, architecture-patterns,
  design-patterns, ux-ui-patterns), each conformed as validatable **RULES/RULESETs** with gates.
- **`02-technologies/`** — registry: which pack + version standardizes a technology (Angular,
  NestJS, git). Each pack owns its RULES (atomic + gate) and RULESETs (named selections).
- **`03-projects/`** — per-project pointers: which instances exist in A3 and the project's
  extra rules/overrides, **composed by reference** (never repeated), resolved from the project's
  `.akuri/` when declared.

A **RULE** is the pair `declaration + gate` (`check-<rule>.py`, three flavors `--action=create|audit|fix`).
A **RULESET** is a named selection of rules (not a procedure). The **resolver** composes a context
and the **engine** (`oma/languages/pseudocode`) applies it via `INVOKE --rule=…`.

## Tools

| Tool | What it does |
|---|---|
| `oma_roots` | returns the declared roots (the source of truth) |
| `oma_discover` | lists every `check*.py`/`build*.py` under a root (the exact paths to run) |
| `oma_orchestrators` | lists the declared Socratic `orchestrate-*` folders + their `check.py` |
| `oma_check` | runs a deterministic `check.py` (a how-to gate, `check-document`, a rule `check-<rule>.py`, …) against an artifact → `{kind, pass, exit_code, output}` |
| `oma_build` | runs a deterministic `build.py` with its declared flags → `{kind, pass, exit_code, output}` |
| `oma_instances` | lists the declared A3 **instances** (layer/technology/location/status + the RULESETs that govern each) from A2 `03-projects/<p>/02-instance-pool` |
| `oma_context` | **resolves a task context and RUNS it**: by `technology`+`applies_to`+`project`, or by `instance` (which also auto-resolves the A3 `target`); composes the RULESET and applies its rule gates through the engine → deterministic PASS/FAIL |

### `oma_context` — the headline

```jsonc
// compose 02-technologies/angular rulesets + 03-projects/invesnetwork extra rules, run them
{"technology":"angular","applies_to":"page","project":"invesnetwork","target":"/path/to/page","action":"audit"}
// -> {"pass":false,"exit_code":1,"output":"… rule no-http-client-in-page FAIL (exit=1) …"}
```

It drives `A2/tools/run-context.py` (resolve → emit self-contained `ctx.pseudo` + `ctx.barrel.yaml`
→ engine). Engine root via `AKURI_OMA_ENGINE` (default `$AKURI_ROOT/oma/languages/pseudocode`).

## The invocation contract (declared, never guessed)

Checkers do not share one entry-argument shape, so `oma_check` never infers it: the caller states the
checker's own arguments in `cli`, and the tool substitutes two placeholders so no machine path is ever
written by hand.

| Placeholder | Becomes |
|---|---|
| `{artifact}` | the resolved artifact path (its presence also means it is NOT appended positionally) |
| `{root}` | the resolved root base, beside the checker |

```jsonc
// A1 document gate: declares --path
{"root":"a1","checker":"02-how-to/how-to-write-a-document/tools/check-frontmatter.py",
 "artifact":"99-AGREEMENTS/00-AGREEMENTS.md","cli":"--path {artifact}"}
// -> {"pass":true,"exit_code":0,"output":"PASS: FRONTMATTER present and complete."}

// grammar check needs a second flag that lives beside the checker
{"root":"a1","checker":"05-pseudocode/tools/check-syntax.py",
 "artifact":"05-pseudocode/pseudocode-language.md",
 "cli":"--path {artifact} --vocab {root}/05-pseudocode/vocab.base.yaml"}
// -> {"pass":true,"exit_code":0,"output":"PASS: all pseudocode lines follow the akuri-oma GRAMMAR."}

// an A2 rule gate (three flavors)
{"root":"a2",
 "checker":"02-technologies/angular/rules/naming/component-filename-kebab-case/deterministic/check-component-filename-kebab-case.py",
 "artifact":"02-technologies/angular", "cli":"--action=audit --path {artifact}"}
```

Every call returns the exact `args`/`cli` array it executed, so a verdict is always traceable to the
command that produced it — a FAIL from the artifact and a failure of the invocation can no longer look
alike.

## Run / install

```bash
cd /mnt/PROJECTS/00-AKURI-OMA/oma/mcp
uv sync                 # create .venv from uv.lock
uv run python server.py # stdio, blocks (no help; JSON-RPC over stdin/stdout)
```

The entrypoint binary is `.venv/bin/akuri-oma-mcp` (installed via `uv pip install -e .`).

Smoke test (imports the server and resolves the declared roots/pack):

```bash
uv run python -c "import sys; sys.path.insert(0,'tools'); import server,_packs; r=server._ROOTS; print('root', server.AKURI_ROOT); print('a1', r.a1); print('a2', r.a2); print('pseudocode', r.pseudocode); print('pack', _packs.pack_dir('frontend/angular'))"
```

## Connect from each host

All hosts call the server via `command` + `args`. Use the venv python and the server script:

```
command: /mnt/PROJECTS/00-AKURI-OMA/oma/mcp/.venv/bin/python
args:    [ "/mnt/PROJECTS/00-AKURI-OMA/oma/mcp/server.py" ]
```

### Hermes — `~/.hermes/config.yaml`

```yaml
mcp_servers:
  akuri-oma:
    command: /mnt/PROJECTS/00-AKURI-OMA/oma/mcp/.venv/bin/python
    args: [ /mnt/PROJECTS/00-AKURI-OMA/oma/mcp/server.py ]
    enabled: true
```

### kilocode / opencode / mimo-code / Claude Code / cursor

Add an MCP server entry named `akuri-oma` with the same `command`/`args`:

```bash
# Claude Code
claude mcp add akuri-oma -- /mnt/PROJECTS/00-AKURI-OMA/oma/mcp/.venv/bin/python \
  /mnt/PROJECTS/00-AKURI-OMA/oma/mcp/server.py

# opencode / kilocode / mimo — MCP servers config:
#   "akuri-oma": { "command": ".../.venv/bin/python", "args": [".../server.py"], "type": "stdio" }
```

## Why Python + MCP v2

Every deterministic script is Python, so a Python server runs them directly (`subprocess.run` on
the same interpreter, 120s timeout). Uses the official `mcp[cli]>=2.2.0` SDK (`MCPServer`, stdio).
JSON-serialisable tools return their payload in `structured_content.result`; `server.py` holds the
exact client reading shape.
