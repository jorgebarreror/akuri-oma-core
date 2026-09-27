# Rule — cross-module

> File: 03-project-specs/backend/nestjs/rules/cross-module/cross-module.md
> Level: L4 (per-technology) · Gate: connection-checker (whole-tree) · Kind: rule (invariant)

No direct import/coupling between modules. Each module stands alone; a module reaches another
module ONLY through a **shared port** (Symbol-token) or the **event emitter**. No module imports
another module's internal implementation. Grouping by supradomain does NOT create an import layer. — MUST