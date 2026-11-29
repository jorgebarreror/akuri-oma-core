# Akuri-OMA Design — Angular base (self-contained · zero dependencies)

A **self-contained, ZERO-DEPENDENCY** design-system base. No npm install, no Tailwind
build, no Angular runtime — just Node stdlib. It mirrors the reference instance
(`~/akuri-oma/boilerplate-test/src/styles.css` + `src/app/shared/design`) and adds the
**canonical contract** so the DS is expressible in **standard terms**.

## Build & verify

```bash
cd design-systems/angular
node tools/build.mjs     # -> dist/design.css (+ dist/assets fonts)  — no dependencies
node tools/check.mjs     # assert the base is standard-compliant and palette-free
# or: npm run check      # (scripts only; package.json declares NO dependencies)
```

`dist/design.css` is a single reusable stylesheet (tokens + canonical contract +
self-hosted fonts + a standard utility layer). Drop it in **any** consumer:

```html
<link rel="stylesheet" href="dist/design.css">
```

## Zero external dependencies (by design)

The build is a plain Node script (`tools/build.mjs`) that:
1. **inlines** the token layer (`design/tokens/**`, resolving `@import`s) — the single
   source of truth for colors;
2. **inlines** the canonical contract (`design/tokens/standard.css` `:root` — Tailwind's
   `@theme` block is stripped for the plain build);
3. **copies** the self-hosted fonts (`design/fonts/assets` → `dist/assets`);
4. **generates** the standard utility classes **from the tokens** (no Tailwind).

Reusable anywhere: Angular, Next, plain HTML, a legacy app — no toolchain required.
Tailwind is **optional** (see `integrations/tailwind/`), never a base requirement.

## What's inside

```
design/                    # the DS (identical to the reference instance)
  styles.tailwind.css      #   OPTIONAL Tailwind-4 entry (for Tailwind apps)
  theme.css                #   OPTIONAL @theme: --ds-* roles → utilities
  tokens/
    primitives/colors.css  #   SINGLE SOURCE OF TRUTH (only file with literal colors)
    composites/…           #   semantic surfaces/status/forms/components
    standard.css           #   canonical contract (--bg/--surface/--fg/--accent/…) [+ @theme]
  components/ system/ fonts/ showcase/ docs/
ux/                        # application components (depend on ds-*, never the reverse)
tools/build.mjs            # zero-dependency build (Node stdlib)
tools/check.mjs            # standard-compliance assertion (Node stdlib)
demo/index.html            # visual proof (uses dist/design.css)
integrations/tailwind/     # OPTIONAL: Tailwind-4 PostCSS entry + config
dist/design.css            # the reusable, self-contained stylesheet
```

## Standard utilities (generated)

`bg-* · text-* · border-*` for the canonical roles (`bg-bg`, `bg-surface`,
`bg-surface-warm`, `text-fg`, `text-fg-2`, `text-muted`, `text-meta`, `border-border`,
`border-border-soft`, `bg-accent`, `text-accent`, `text-accent-on`, `bg-success/warn/danger`…),
`rounded-*`, `font-display/body/sans/mono`, `text-xs…4xl`, `leading-body/tight`,
`tracking-display`, plus spacing (`p-*/px-*/py-*/pt-*/pb-*/m-*/mt-*/mb-*/gap-*`) and a few
layout helpers (`flex`, `flex-col`, `flex-wrap`, `items-center`, `justify-between`, `grid`).

## The rules of expression

- **Tokens only.** Only `design/tokens/primitives/colors.css` holds literal colors.
- **No raw Tailwind palette.** No `bg-slate-800`, `text-indigo-600`, `border-emerald-200`,
  `text-amber-500`… Use a semantic utility or `--ds-*`. (Enforced by the design pack rule
  `design-standard`.)
- **Layer direction.** `primitives → composites → components → ux`; `ux` depends on `ds-*`,
  never the reverse. `tokens/standard.css` is a bridge (composite), never a source.

## Optional Tailwind 4 integration

If (and only if) the consumer already uses Tailwind 4, they can `@import` the DS as
`@theme` utilities via `design/styles.tailwind.css` (or the ready entry under
`integrations/tailwind/`). This is a convenience layer, **not** a base dependency.

See `design/docs/design-standard.md` for the full standard.
