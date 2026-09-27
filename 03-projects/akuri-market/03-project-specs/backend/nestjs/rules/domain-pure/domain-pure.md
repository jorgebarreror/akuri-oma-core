# Rule — domain-pure

> File: 03-project-specs/backend/nestjs/rules/domain-pure/domain-pure.md
> Level: L4 (per-technology) · Gate: structure-checker + connection-checker · Kind: rule (invariant)

Domain entities carry **zero external dependencies** (no framework imports, no HTTP, no Data
Connect reference). They are pure business data + behavior. Persistence happens through adapters;
issues, events, and errors stay inside the domain. — MUST