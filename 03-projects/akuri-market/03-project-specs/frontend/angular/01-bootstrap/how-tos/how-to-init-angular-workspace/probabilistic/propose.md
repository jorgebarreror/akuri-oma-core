# Proposer — how-to-init-angular-workspace

Your job: PROPOSE the `ng new` invocation that bootstraps the `akuri-front` workspace. You are the
PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you by running
the real CLI the same way every time.

## what to propose
- The canonical invocation: `ng new akuri-front --style=css --standalone --routing --skip-git --package-manager=npm`
- The skeleton it produces (angular.json, src/main.ts, src/styles.css, app routes).

## conditions of entry you must honor
- An Angular CLI resolves (global / repo-local / npx). If not → do NOT propose to run ng new;
  report CLI-MISSING.
- Monorepo root exists; `akuri-front/` is absent (idempotence).
- Instance name is kebab-case; style is `css` ONLY (the system uses CSS).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.