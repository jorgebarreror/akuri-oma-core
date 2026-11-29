# next-classic

Classic Next.js App Router: route folders with `page.tsx` and `layout.tsx`, server
components by default, client components behind `"use client"`, data in `services/`
or the server component, and `route.ts` for HTTP handlers. No OMA page anatomy
(`business/`, `<page>.data.ts` / `.contract.ts` / `.mock.ts`, `@akuri-page`) and no
ADL mandate.

- Includes: `next-base` (App Router shape, naming, client directive, images,
  no browser APIs in server components, no native dialogs).
- Drift: rejects `oma` shapes.
- Ruleset: [`rulesets/next-classic-app.ruleset.md`](rulesets/next-classic-app.ruleset.md).
- Module constructor: [`module/how-to/cross-cutting/how-to-create-module/how-to-create-module.md`](module/how-to/cross-cutting/how-to-create-module/how-to-create-module.md)
  — scaffolds page + layout + client component + service, verified by
  `classic-route-layout` and `no-oma-anatomy`.
