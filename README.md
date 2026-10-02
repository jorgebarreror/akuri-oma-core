---
schemaVersion: 1
barrel: packs
title: Akuri Packs
summary: The bundled plugin registry of Akuri-OMA knowledge packs — one folder per
  pack (a technology, documentation or design), each self-described by its own
  pack.yaml and discovered by the engine via `search_dirs()`. Packs are DATA for
  the single engine access point (akuri-oma-mcp); they are never MCP servers and
  never decision-makers. External packs can be added through AKURI_PACKS_PATH.
---

# akuri-packs — The bundled knowledge-pack registry

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this repo holds every bundled Akuri-OMA pack as a subfolder. A pack
standardizes ONE domain (a technology, documentation or design) and ships its
deterministic machinery: `pack.yaml` (manifest + version + capabilities),
`barrel.yaml` (tools by name), rules/rulesets, constructors (how-tos), patterns and
gates. The engine discovers packs by globbing `*/pack.yaml` — adding a pack is
adding a folder, with zero engine changes (plugin model).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: read in USE_MODE=INFORM to know which pack standardizes a technology;
in USE_MODE=AUDIT to verify every pack conforms (own pack.yaml + A2 registry +
barrel consistency).

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (pack.yaml · barrel.yaml) · TECH=PYTHON (gates) ·
TECH=ADL · TECH=PSEUDO.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PLUGIN_REGISTRY (discovery by pack.yaml);
ARCH_PATTERN=SINGLE_ACCESS_POINT (the engine composes every pack).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SELF_DESCRIBED (pack.yaml is the contract);
DESIGN_PATTERN=DATA_NOT_SERVER (packs are never MCP servers).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SNAKE_CASE (pack slugs).

## CHAPTER 3: STEPS

### SECTION 01-THE-REGISTRY

WRITE INFO: the bundled packs are:

| Pack | Kind | Technology | Version |
|---|---|---|---|
| `angular/` | technology | angular | 1.3.0 |
| `nest/` | technology | nest | 1.0.0 |
| `dataconnect/` | technology | dataconnect | 1.0.0 |
| `flutter/` | technology | flutter | 1.0.0 |
| `next/` | technology | next | 1.1.0 |
| `starlight/` | technology | starlight | 1.0.0 |
| `design/` | technology | design | 0.1.0 |
| `documentation/` | documentation | documentation | 0.1.0 |

WRITE INFO: the version truth is each pack's own `pack.yaml`. A2's
`02-technologies/<tech>/pack.yaml` declares WHICH pack + version a technology uses.

### SECTION 02-THE-CONTRACT

WRITE RULE: every pack MUST have a `pack.yaml` with schemaVersion, pack id, kind,
technology, version, barrel, and its constructors/rulesets; a `barrel.yaml` mapping
its tools; and MUST NOT run its own MCP server as an access point (the engine is the
single access point). — MUST

WRITE RULE: adding a pack = adding a folder with `pack.yaml`; the engine discovers it
automatically. Removing a pack = removing the folder AND its A2 declaration. — MUST

### SECTION 03-EXTERNAL-PACKS

WRITE INFO: the engine honors `AKURI_PACKS_PATH` (colon-separated roots). A root is
added as another pack source, so packs can be installed outside this repo.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with the engine: `python3 <specs>/tools/select-context.py
--instance <p>/<layer>/<stem>` resolves the pack's rules/rulesets; `search_dirs()`
lists every `akuri-packs/*/pack.yaml`.

### SECTION 02-CLOSING

WRITE INFO: packs are knowledge data; the methodology (A1) governs, A2 declares which
pack+version a technology uses, the engine composes and gates.