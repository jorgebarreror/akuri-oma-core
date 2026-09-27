# Engineering Tool — codebase-memory-mcp

> File: 04-engineering-tools/codebase-memory-mcp.md
> Produced by: how-to-write-a-engineering-tool.template.md
> Level: L2

1. **tool-id** — `engineering-tool.codebase-memory-mcp`

2. **purpose** — code intelligence: indexes the project's repositories into a persistent
   knowledge graph (functions, classes, call chains, HTTP routes, cross-service links) and
   answers structural queries in milliseconds, so agents explore the codebase without
   file-by-file grep.

3. **kind** — `code-intelligence`

4. **interface** — `/home/alfred/.local/bin/codebase-memory-mcp`

5. **config-location** — `~/.config/opencode/opencode.json`, `~/.hermes/config.yaml`

6. **depends-on** — the installed binary at `~/.local/bin/codebase-memory-mcp`; a shared
   coordination daemon under `~/.cache/codebase-memory-mcp/`; indexed projects
   (`invesnetwork-monorepo`, `akuri-market-monorepo`).

7. **compliance** — L1 rule 9 (declared = built): the gate verifies the interface binary
   exists and the config-location declares the tool-id. The tool is cross-project
   engineering infrastructure, not a product technology (see `03-definitions/engineering-tool.md`).