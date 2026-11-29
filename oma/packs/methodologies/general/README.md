---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: AKURI_PACK_METHODOLOGIES
summary: The methodologies pack — tech-neutral methodologies, pattern catalogs
  (architecture, design, ux-ui), strategies, conventions and the cybersecurity
  orchestrator, each conformed as validatable RULESET/RULE/mechanism, never bare
  prose. Lives in akuri-packs/ as a data plugin discovered by the engine.
---

# akuri-packs/methodologies/general — The general methodologies pack

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: general, technology-agnostic best-practice specifications that hold for
ANY system and ANY technology: pattern catalogs (architecture, design, ux-ui),
strategies, conventions (naming), risk, the construction intake, and the
cybersecurity orchestration. Not mentioned prose: each is conformed as a validatable
RULESET/RULE/mechanism with its deterministic gate.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: read in USE_MODE=INFORM to resolve a pattern or strategy; applied in
USE_MODE=AUDIT to gate an artifact against a general rule; in USE_MODE=CONSTRUCT to
run the cybersecurity orchestrator.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (methodology). TECH=MARKDOWN · TECH=PSEUDO (mechanisms) ·
TECH=PYTHON (gates).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PLUGIN (kind: methodology, discovered by pack.yaml);
ARCH_PATTERN=ORCHESTRATE (cybersecurity investigation).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONFORMED_RULES (rulesets/rules with gates, never prose).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter).

## CHAPTER 3: THE CONTENT

### SECTION 01-DOMAINS

WRITE INFO: the pack is organized by domain:

| Folder | Holds |
|---|---|
| `architecture-patterns/` | data (cqrs, saga, outbox…), integration, structural (hexagonal, bff…) |
| `design-patterns/` | behavioral, creational, structural catalogs |
| `ux-ui-patterns/` | ui and ux pattern guides |
| `naming-conventions/` | naming/file-naming agreements |
| `risk/` | risk guidance |
| `construction-intake/` | the intake-brief process |
| `cybersecurity/` | the security-investigation orchestrator (barrel + mechanism + gates) and its rules/rulesets |

### SECTION 02-THE-GATES

WRITE INFO: the deterministic gates are registered in `barrel.yaml`:
check-security-investigation, check-investigation-summary, check-no-secrets-in-repo.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with the engine: `oma_discover(root="methodologies")` lists the
gates; `oma_orchestrators(root="methodologies")` lists the cybersecurity orchestrator;
`resolve-context` composes the general rulesets via `pack_dir("methodologies")`.

### SECTION 02-CLOSING

WRITE INFO: A2 keeps no pointer to this pack; the engine discovers it as a data
plugin (`pack_dir("methodologies")`) and each project declares it when it uses it.