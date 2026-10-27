---
file: README.md
doc-type: README
level: L3
area: A2
position: 0
title: CLASSIC_MODULE_HOW_TO_CATALOG
summary: >-
  Barrel index of the classic module constructor: the how-to that scaffolds a
  feature module, the deterministic builder, and the gates that verify it.
---

# Classic module how-to catalog


## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this barrel indexes the classic module constructor. The how-to is a FORM
(`cross-cutting/how-to-create-module/how-to-create-module.md`) with its deterministic
builder in `tools/`, plus the two classic gates that verify the result.

- [`how-to-create-module`](cross-cutting/how-to-create-module/how-to-create-module.md)
  — scaffolds `<entity>.module.ts`, `<entity>.controller.ts` and
  `<entity>.service.ts` in one folder, with no layer folders.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=NESTJS, TECH=NODE (ts-node), TECH=YAML (BARREL).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_FEATURE_MODULE.

## CHAPTER 3: TOOLS

### SECTION 01-TOOL-CATALOG

WRITE INFO: every TOOL_ID resolves to a tool listed here; each runs in three
flavors (`--action create|audit|fix`, exit 0 = PASS, 1 = FAIL).

| Tool | Kind | Path |
|---|---|---|
| `build-module` | builder | `cross-cutting/how-to-create-module/tools/build-module.ts` |
| `check-classic-module-layout` | gate | `../../rules/structure/classic-module-layout/deterministic/check-classic-module-layout.py` |
| `check-classic-service-owns-data` | gate | `../../rules/architecture/classic-service-owns-data/deterministic/check-classic-service-owns-data.py` |

### SECTION 02-USE-A-HOW-TO

WRITE INFO: the construct command of the builder:

```
ts-node how-to/cross-cutting/how-to-create-module/tools/build-module.ts \
  --action=create --module-dir <abs-module-dir> [--entity <kebab>]
```

WRITE INFO: the audit and fix commands use the same flags with
`--action=audit` or `--action=fix`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the catalog is valid when every TOOL_ID resolves and the builder's
audit flavor passes on a constructed module.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
