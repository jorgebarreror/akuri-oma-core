---
file: codebase-memory-mcp.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CODEBASE_MEMORY_MCP
summary: 1. **tool-id** — `engineering-tool.codebase-memory-mcp`
category: 04-engineering-tools
scope: the 04-engineering-tools specification
---

# Engineering Tool — codebase-memory-mcp

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **tool-id** — `engineering-tool.codebase-memory-mcp`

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

WRITE INFO: > File: 04-engineering-tools/codebase-memory-mcp.md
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

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
