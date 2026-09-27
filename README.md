# akuri-oma-mcp

MCP server that exposes the **real** Akuri-OMA deterministic machinery (`check.py` / `build.py`)
as portable stdio MCP tools. It is **not** tied to any agent harness — any MCP-capable host
(Hermes, kilocode, opencode, mimo-code, Claude Code, cursor, ...) mounts it by `command` + `args`.

It does NOT reimplement the methodology. It executes what already exists in the Akuri-OMA sources
of truth and returns the authoritative PASS/FAIL — the L1 rule 9 mapping (model proposes, tool
guarantees).

## Sources of truth (single, declared at start, never invented by the model)

| Root | Meaning | Default |
|---|---|---|
| `a1` | methodology (governs, immutable L1) | `/media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-system` |
| `a2` | per-project specs (declares) | `/media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-specifications` |
| `a3-invesnetwork` | real invesnetwork code (is-the-truth) | `/media/alfred/PROJECTS1/AVATAR/INVESNETWORK/03-REPOS/invesnetwork-monorepo` |
| `a3-akurimarket` | real akuri-market code (is-the-truth) | `/media/alfred/PROJECTS1/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo` |

Chain: **A1 governs → A2 declares → A3 builds/verifies.** On mismatch fix A2, never bend A3.
Override a root with env: `AKURI_OMA_A1_ROOT`, `AKURI_OMA_A2_ROOT`, `AKURI_OMA_A3_INVESNETWORK`,
`AKURI_OMA_A3_AKURIMARKET`.

## Tools

| Tool | What it does |
|---|---|
| `oma_roots` | returns the declared roots (the source of truth) |
| `oma_discover` | lists every `check*.py`/`build*.py` under a root (the exact paths to run) |
| `oma_orchestrators` | lists the declared Socratic `orchestrate-*` folders + their `check.py` |
| `oma_check` | runs a deterministic `check.py` against an artifact → `{kind, pass, exit_code, output}` |
| `oma_build` | runs a deterministic `build.py` with its declared flags → `{kind, pass, exit_code, output}` |

## The invocation contract (declared, never guessed)

Checkers do not share one entry-argument shape, so `oma_check` never infers it: the caller states the
checker's own arguments in `cli`, and the tool substitutes two placeholders so no machine path is ever
written by hand.

| Placeholder | Becomes |
|---|---|
| `{artifact}` | the resolved artifact path (its presence also means it is NOT appended positionally) |
| `{root}` | the resolved root base, beside the checker |

```jsonc
// A1 how-to gate: declares --path
{"root":"a1","checker":"02-how-to/how-to-write-an-akuri-oma-document/tools/check-frontmatter.py",
 "artifact":"99-AGREEMENTS/00-AGREEMENTS.md","cli":"--path {artifact}"}
// -> {"kind":"pass","pass":true,"exit_code":0,"output":"PASS: FRONTMATTER present and complete."}

// check-syntax needs a second flag that lives beside the checker
{"root":"a1","checker":"05-pseudocode/tools/check-syntax.py",
 "artifact":"05-pseudocode/pseudocode-language.md",
 "cli":"--path {artifact} --vocab {root}/05-pseudocode/vocab.base.yaml"}
// -> {"kind":"pass","pass":true,"exit_code":0,"output":"PASS: all pseudocode lines follow the akuri-oma GRAMMAR."}

// An empty cli keeps the positional contract for check.py scripts reading sys.argv[1]
```

Every call returns the exact `args`/`cli` array it executed, so a verdict is always traceable to the
command that produced it — a FAIL from the artifact and a failure of the invocation can no longer look
alike.

## Run / install

```bash
cd /media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp
uv sync                 # create .venv from uv.lock
uv run python server.py # stdio, blocks (no help; JSON-RPC over stdin/stdout)
```

The entrypoint binary is `.venv/bin/akuri-oma-mcp` (installed via `uv pip install -e .`).

Self-test (launches the server and calls real tools over stdio):

```bash
uv run python probe.py
```

## Connect from each host

All hosts call the server via `command` + `args`. Use the venv python and the server script
(portable across every client):

```
command: /media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp/.venv/bin/python
args:    [ "/media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp/server.py" ]
```

### Hermes — `~/.hermes/config.yaml`

```yaml
mcp_servers:
  akuri-oma:
    command: /media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp/.venv/bin/python
    args: [ /media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp/server.py ]
    enabled: true
```

### kilocode / opencode / mimo-code / Claude Code / cursor

Add an MCP server entry named `akuri-oma` with the same `command`/`args`. These clients accept it
via their `mcp.json` / settings / `claude mcp add`:

```bash
# Claude Code
claude mcp add akuri-oma -- /media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp/.venv/bin/python \
  /media/alfred/PROJECTS1/00-AKURI-OMA/akuri-oma-mcp/server.py

# opencode / kilocode / mimo — paste into their MCP servers config:
#   "akuri-oma": { "command": ".../.venv/bin/python", "args": [".../server.py"], "type": "stdio" }
```

## Why Python + MCP v2

Every deterministic script is Python, so a Python server runs them directly (`subprocess.run` on
the same interpreter, 120s timeout). Uses the official `mcp[cli]>=2.2.0` SDK (`MCPServer`, stdio).
JSON-serialisable tools return their payload in `structured_content.result`; check `probe.py` for
the exact client reading shape.