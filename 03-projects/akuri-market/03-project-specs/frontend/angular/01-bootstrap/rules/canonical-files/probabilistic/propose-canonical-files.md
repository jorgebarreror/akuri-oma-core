# Proposer — canonical-files (whitelist)

Propose a rule: the paths owned by the Angular CLI, Tailwind/PostCSS, or orval
are NEVER a violation; they are whitelisted by the architecture audits. Include:
- angular.json, tsconfig*.json, package.json, package-lock.json, eslint/prettier configs.
- dist/, node_modules/, .env*, postcss.config.js, orval.config.ts.
- orval generated output (`src/shared/api-sdk/generated/`) — whitelisted, NEVER hand-edited.

- `src/main.ts`, `src/index.html`, `src/styles.css` (CLI-produced entry files).

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(canonical-files/whitelist), its gate (structure-checker,audit), and NO placeholders.

Gate: `deterministic/check-canonical-files.py <rule.md>` exit 0 PASS / 1 FAIL.