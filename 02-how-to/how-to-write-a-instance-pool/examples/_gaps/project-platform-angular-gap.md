# Instance Pool — platform Angular (deliberately NON-conforming)

> File: examples/_gaps/project-platform-angular-gap.md

Deliberately non-conforming instance-pool. It is rejected: the independent-core
claim is left empty and a placeholder remains.

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The admin Angular 22 core, `platform` app.

2. **repo-location** — where it lives
   - `projects/platform/`.

3. **entry-point** — its entry point / main
   - `projects/platform/src/main.ts`.

4. **naming** — how it is named in code, scripts, config
   - `platform` in `angular.json`; scripts `build:platform`.

5. **version-reality** — declared version matches the real one
   - `@angular/core` is `22.x`, matching L3.

6. **independent-core** — confirms it is an independent core
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — expected FAIL (empty independent-core).