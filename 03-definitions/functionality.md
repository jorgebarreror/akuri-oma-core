# Glossary - functionality

> File: 03-definitions/functionality.md
> Tier: tech-neutral. One term, one file.

## Definition

- **functionality** - a totally vertical functional unit of a feature:traverses persistence->backend->frontend->back;belongs to exactly one feature;never a standalone layer piece.
- In Akuri-OMA each functionality is one row of the feature's `vertical.md` — with its
  top-down chain (table → use-case → endpoint → api-sdk → page) and bottom-up trace (every
  placed element → its functionality).
