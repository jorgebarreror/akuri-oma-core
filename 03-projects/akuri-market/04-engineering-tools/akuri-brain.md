# Engineering Tool — akuri-brain

> File: 04-engineering-tools/akuri-brain.md
> Produced by: how-to-write-a-engineering-tool.template.md
> Level: L2

1. **tool-id** — `engineering-tool.akuri-brain`

2. **purpose** — persistent memory and knowledge graph for the agents: stores conversation
   context, memory tiers (short/mid/long-term), agent registry, project graph, and scheduled
   jobs, so sessions resume context and decisions are traceable across conversations.

3. **kind** — `memory`

4. **interface** — `docker exec -i memory-service-app node dist/src/mcp-stdio.js`

5. **config-location** — `~/.config/opencode/opencode.json`, `~/.hermes/config.yaml`

6. **depends-on** — the `memory-service-app` docker container running the Akuri memory
   service; docker CLI available on the host.

7. **compliance** — L1 rule 9 (declared = built): the gate verifies the interface command
   resolves and the config-location declares the tool-id. The tool is cross-project
   engineering infrastructure, not a product technology (see `03-definitions/engineering-tool.md`).