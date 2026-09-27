# Deterministic solutions — how-to-create-page

The page-architecture templates are DETERMINISTIC SOLUTIONS of this how-to. All templates
live here; `--template <page-type>.<device-suffix>` SELECTS a composite.

## Layout

```
primitives/
  <region>/
    <type>.<device-suffix>.snippet    # one primitive (header/aside/footer/body block)
<page-type>.<device-suffix>/          # a SELECTABLE composite (page architecture)
  README.md
  template.json                       # regions → primitive snippets (+ sections)
  integrator.scaffold.ts              # region placeholders {{region:<name>}}
```

## Naming

- `d` desktop (≥1024) · `t` tablet (768–1023) · `m` mobile (<768) · combos `dt`/`dm`/`dtm`.
- A composite name = `kebab-page-type` + `.` + non-empty suffix (subset of `d`/`t`/`m`).

## Composability

Primitives are building blocks for ONE region; composites are page architectures built FROM
primitives. To add a page architecture: add primitives if needed, create a composite folder
with its manifest + scaffold, register it in the how-to registry + checker.
