---
file: akuri-brain.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: AKURI_BRAIN
summary: 1. **tool-id** — `engineering-tool.akuri-brain`
category: 04-engineering-tools
scope: the 04-engineering-tools specification
---

# Engineering Tool — akuri-brain

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **tool-id** — `engineering-tool.akuri-brain`

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > File: 04-engineering-tools/akuri-brain.md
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
