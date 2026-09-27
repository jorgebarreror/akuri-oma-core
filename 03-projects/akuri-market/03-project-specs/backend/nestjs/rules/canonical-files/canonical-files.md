# Rule — canonical-files (whitelist)

> File: 03-project-specs/backend/nestjs/rules/canonical-files/canonical-files.md
> Level: L4 (per-technology) · Gate: structure-checker (audit ignores these) · Kind: rule (boundary)

The paths owned by the technology or its libraries are NEVER treated as a violation and are
ignored by architecture audits. They are the **whitelist** — fixed names produced by the tech
or a library, never renamed, never reported as naming/placement violations.

- package.json, pnpm-lock.yaml | nest-cli.json | tsconfig*.json | eslint*.js, prettier*.js
- dist/ (build output) | node_modules/ | .env* | generated clients (e.g. orval SDK output)

Adding/removing from this list is a methodology decision, not a per-module freedom. — MUST