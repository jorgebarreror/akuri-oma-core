---
file: README.md
doc-type: README
level: L3
area: A2
position: 0
title: CLASSIC_NEXT_MODULE_HOW_TO_CATALOG
summary: >-
  Barrel index of the classic Next.js module constructor: the how-to that scaffolds
  an App Router segment, its deterministic builder and the gates that verify it.
---

# Classic Next.js module how-to catalog


## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this barrel indexes the classic Next.js module constructor.

- [`how-to-create-module`](cross-cutting/how-to-create-module/how-to-create-module.md)
  — scaffolds `page.tsx`, `layout.tsx`, a client component and a service in one route
  folder.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=TYPESCRIPT, TECH=NEXT, TECH=REACT, TECH=NODE (ts-node), TECH=YAML.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_APP_ROUTE.

## CHAPTER 3: TOOLS

### SECTION 01-TOOL-CATALOG

WRITE INFO: every TOOL_ID resolves to a tool listed here; each runs in three flavors
(`--action create|audit|fix`, exit 0 = PASS, 1 = FAIL).

| Tool | Kind | Path |
|---|---|---|
| `build-module` | builder | `cross-cutting/how-to-create-module/tools/build-module.ts` |
| `classic-route-layout` | gate | `../../rules/structure/classic-route-layout/deterministic/check-classic-route-layout.py` |
| `no-oma-anatomy` | gate | `../../rules/drift/no-oma-anatomy/deterministic/check-no-oma-anatomy.py` |

### SECTION 02-USE-A-HOW-TO

WRITE INFO: the construct command of the builder:

```
ts-node how-to/cross-cutting/how-to-create-module/tools/build-module.ts \
  --action=create --module-dir <abs-route-folder> [--entity <kebab>]
```

WRITE INFO: the audit and fix commands use the same flags with
`--action=audit` or `--action=fix`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the catalog is valid when every TOOL_ID resolves and the builder's audit
flavor passes on a constructed route.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
