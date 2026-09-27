# Rule — canonical-files (whitelist)

> File: 03-project-specs/frontend/angular/01-bootstrap/rules/canonical-files/canonical-files.md
> Level: L4 (per-technology) · Gate: structure-checker (audit ignores these) · Kind: rule (boundary)

The paths owned by the technology or its libraries are NEVER treated as a violation and are
ignored by architecture audits. They are the **whitelist** — fixed names produced by the Angular
CLI, Tailwind/PostCSS, or orval, never renamed, never reported as naming/placement violations.

- package.json, package-lock.json | angular.json | tsconfig*.json | eslint*.js, prettier*.js
- dist/ (build output) | node_modules/ | .env* | postcss.config.js | orval.config.ts
- generated clients output (e.g. `src/shared/api-sdk/generated/` — orval SDK output, never hand-edited)
- `src/main.ts`, `src/index.html`, `src/styles.css` (CLI-produced entry files)

Adding/removing from this list is a methodology decision, not a per-page freedom. — MUST
The generated orval client (`shared/api-sdk/generated/`) MUST NOT be hand-edited; regenerate it
instead. — MUST