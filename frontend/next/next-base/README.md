# next-base

Neutral Next.js conventions shared by every `next` variant: the App Router shape,
PascalCase component files, kebab-case module files, feature-not-type folders,
`route.ts` handlers, the `"use client"` directive, no browser APIs in server
components, `next/image` and no native dialogs.

- Ruleset: [`rulesets/next-naming.ruleset.md`](rulesets/next-naming.ruleset.md)
- Rules: `next-component-filename-pascal-case`, `next-module-filename-kebab-case`,
  `folder-feature-not-type`, `route-file-suffix`, `client-component-directive`,
  `no-direct-browser-apis`, `single-notification-channel`, `no-raw-img`,
  `instance-conformance`.
- Never declared by a project; the variants incorporate it with `includes`.
