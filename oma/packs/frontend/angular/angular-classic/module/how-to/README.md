---
file: README.md
doc-type: README
level: L3
area: A2
position: 0
title: CLASSIC_ANGULAR_MODULE_HOW_TO_CATALOG
summary: >-
  Barrel index of the classic Angular module constructor: the how-to that scaffolds
  a feature folder, its deterministic builder and the gates that verify it.
---

# Classic Angular module how-to catalog


## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this barrel indexes the classic Angular module constructor.

- [`how-to-create-module`](cross-cutting/how-to-create-module/how-to-create-module.md)
  — scaffolds `<entity>.routes.ts`, `<entity>.component.ts` and
  `<entity>.service.ts` in one feature folder.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=ANGULAR, TECH=NODE (ts-node), TECH=YAML (BARREL).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_FEATURE_FOLDER.

## CHAPTER 3: TOOLS

### SECTION 01-TOOL-CATALOG

WRITE INFO: every TOOL_ID resolves to a tool listed here; each runs in three
flavors (`--action create|audit|fix`, exit 0 = PASS, 1 = FAIL).

| Tool | Kind | Path |
|---|---|---|
| `build-module` | builder | `cross-cutting/how-to-create-module/tools/build-module.ts` |
| `classic-feature-layout` | gate | `../../rules/structure/classic-feature-layout/deterministic/check-classic-feature-layout.py` |
| `classic-service-owns-http` | gate | `../../rules/architecture/classic-service-owns-http/deterministic/check-classic-service-owns-http.py` |
| `no-oma-anatomy` | gate | `../../rules/drift/no-oma-anatomy/deterministic/check-no-oma-anatomy.py` |

### SECTION 02-USE-A-HOW-TO

WRITE INFO: the construct command of the builder:

```
ts-node how-to/cross-cutting/how-to-create-module/tools/build-module.ts \
  --action=create --module-dir <abs-feature-folder> [--entity <kebab>]
```

WRITE INFO: the audit and fix commands use the same flags with
`--action=audit` or `--action=fix`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the catalog is valid when every TOOL_ID resolves and the builder's
audit flavor passes on a constructed module.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
