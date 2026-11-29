---
schemaVersion: 1
barrel: packs
title: Akuri Packs
summary: The bundled plugin registry of Akuri-OMA knowledge packs, grouped by domain
  (frontend, backend, languages, methodologies, persistence, data-access, orm, data,
  infrastructure). Each pack is self-described by its own pack.yaml and discovered by
  the engine through packs.yaml plus recursive pack.yaml discovery. Packs are DATA
  for the single engine access point (akuri-oma-mcp); they are never MCP servers and
  never decision-makers. External packs can be added through AKURI_PACKS_PATH.
---

# akuri-packs — The bundled knowledge-pack registry

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this repo holds every bundled Akuri-OMA pack, grouped by DOMAIN. A pack
standardizes ONE domain (a language, technology, methodology, documentation or data
access) and ships its deterministic machinery: `pack.yaml` (manifest + version +
capabilities), `barrel.yaml` (tools by name), rules/rulesets, constructors (how-tos),
patterns and gates.

WRITE INFO: the library is frozen. `packs.yaml` is GENERATED from each pack's
`pack.yaml` (`tools/build-packs-index.py`) and validated by `check-packs.py` (K05).
The engine resolves a technology or alias through that catalogue; A2 is not part of
pack resolution. Adding a pack means adding its folder and regenerating the catalogue.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: INFORM to know which pack standardizes a domain; AUDIT to verify every
pack conforms (own pack.yaml + registry entry + A2 pointer + barrel consistency).

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (pack.yaml · barrel.yaml · packs.yaml) · TECH=PYTHON (gates) ·
TECH=ADL · TECH=PSEUDO.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOMAIN_GROUPED_REGISTRY (one folder per domain, one pack per
domain concern); ARCH_PATTERN=SINGLE_ACCESS_POINT (the engine composes every pack).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SELF_DESCRIBED (pack.yaml is the contract);
DESIGN_PATTERN=REGISTRY_PLUS_RECURSIVE_DISCOVERY (packs.yaml is the index; recursive
discovery supports external roots).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SNAKE_CASE (pack slugs).

## CHAPTER 3: STEPS

### SECTION 01-THE-REGISTRY

WRITE INFO: the bundled packs are grouped as follows:

| Group | Pack path | Kind | Technology | Version |
|---|---|---|---|---|
| backend | `backend/nest/nest-base/` | technology | nest | 0.1.1 |
| backend | `backend/nest/nest-classic/` | technology | nest | 0.2.0 |
| backend | `backend/nest/nest-oma/` | technology | nest | 1.1.1 |
| data | `data/dataconnect/` | technology | dataconnect | 1.0.0 |
| data | `data/supabase/` | technology | supabase | 1.0.0 |
| data-access | `data-access/pdo/` | technology | pdo | 1.0.0 |
| frontend | `frontend/angular/angular-base/` | technology | angular | 0.1.0 |
| frontend | `frontend/angular/angular-classic/` | technology | angular | 0.1.0 |
| frontend | `frontend/angular/angular-oma/` | technology | angular | 2.1.2 |
| frontend | `frontend/design/` | technology | design | 0.1.0 |
| frontend | `frontend/flutter/` | technology | flutter | 1.0.0 |
| frontend | `frontend/next/next-base/` | technology | next | 0.1.0 |
| frontend | `frontend/next/next-classic/` | technology | next | 0.1.0 |
| frontend | `frontend/next/next-oma/` | technology | next | 2.0.0 |
| frontend | `frontend/starlight/` | technology | starlight | 1.0.0 |
| infrastructure | `infrastructure/cloudflare/` | technology | cloudflare | 1.0.0 |
| languages | `languages/php/` | language | php | 1.1.0 |
| methodologies | `methodologies/documentation/` | documentation | documentation | 0.1.2 |
| methodologies | `methodologies/general/` | methodology | methodologies | 0.1.1 |
| orm | `orm/prisma/` | technology | prisma | 1.0.0 |
| persistence | `persistence/mariadb/` | technology | mariadb | 1.1.0 |
| persistence | `persistence/mysql/` | technology | mysql | 1.0.0 |
| persistence | `persistence/neon/` | technology | neon | 1.0.0 |
| persistence | `persistence/postgres/` | technology | postgres | 1.1.0 |
| vcs | `vcs/git/` | technology | git | 0.1.0 |

WRITE INFO: the version truth is each pack's own `pack.yaml`; `packs.yaml` is the
generated index. A project declares the packs it needs in
`.akuri/01-tech-stack/stack.yaml` (`packs: [{id, version}]`); it reads only those.

### SECTION 02-THE-CONTRACT

WRITE RULE: every pack MUST have a `pack.yaml` with schemaVersion, pack id, kind,
technology, version, barrel, and its constructors/rulesets; a `barrel.yaml` mapping
its tools; and MUST NOT run its own MCP server as an access point (the engine is the
single access point). — MUST

WRITE RULE: adding a pack = adding a folder with `pack.yaml` AND a `packs.yaml` entry;
a technology pack additionally declares its A2 pointer. Removing a pack = removing
the folder, its registry entry and its A2 declaration. — MUST

WRITE RULE: grouped folders MUST stay one level below the domain root
(`<domain>/<family>/<pack>/`); a pack MUST NOT be nested inside another pack, but a family folder without `pack.yaml` may group its variants. — MUST

### SECTION 03-EXTERNAL-PACKS

WRITE INFO: the engine honors `AKURI_PACKS_PATH` (colon-separated roots). A root is
added as another pack source. External roots may be flat or grouped; the engine
discovers them recursively when no registry entry exists.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with the engine:
  - `python3 tools/check-packs.py` validates the registry (path, id, technology, version).
  - `python3 -c "import _packs; print(_packs.pack_dir('<tech>'))"` resolves the pack.
  - `python3 -c "import _packs; print(_packs.search_dirs())"` lists every pack folder.
  - `packs.yaml` entries resolve to an existing `pack.yaml` whose `technology` matches.

### SECTION 02-CLOSING

WRITE INFO: packs are knowledge data; A1 directives govern, A2 declares which
pack a technology uses, the engine composes and gates.
