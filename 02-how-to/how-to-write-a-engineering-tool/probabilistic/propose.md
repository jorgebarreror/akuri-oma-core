# Proposer — Engineering Tool (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `04-engineering-tools/<tool-id>.md` declaration for a project.
Load the how-to form (`how-to-write-a-engineering-tool.template.md`) and the L1..L5 docs
that govern it (rule 10: only what governs).

> Author a conforming engineering-tool declaration. Target artifact:
> `04-engineering-tools/<tool-id>.md` (L2, per project). Fill every field; leave none empty;
> write in English, short, precise, non-contradictory.
>
> - `tool-id` — `engineering-tool.<name>` (the name is what the agent environment calls it,
>   e.g. `akuri-brain`, `codebase-memory-mcp`)
> - `purpose` — the capability this tool gives the system (memory, code intelligence, ...)
> - `kind` — one of `mcp-server` | `memory` | `code-intelligence` | `cli` | `agent`
> - `interface` — the EXACT command/binary as configured in the agent environment
>   (absolute path, or resolved command; read it from the real config, never invent it)
> - `config-location` — where the tool is declared; list EVERY agent environment that
>   declares it, comma-separated (e.g. `~/.config/opencode/opencode.json`,
>   `~/.hermes/config.yaml`). The gate checks each one.
> - `depends-on` — what must exist for the tool to work (docker container, binary, network)
> - `compliance` — the rule bricks that govern (L1 rule 9 declared = built; the gate verifies
>   interface + config-location against the real environment)
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
> The gate FAILs if the interface binary does not exist or the config-location does not mention
> the tool-id — fix the declaration to match reality, never bend reality to match the declaration.