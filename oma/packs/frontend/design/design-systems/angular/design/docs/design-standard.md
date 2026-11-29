# Design standard — Angular DS (Akuri-OMA)

> Reference: the OMA-conformant instance `~/akuri-oma/boilerplate-test`
> (`src/styles.css` + `src/app/shared/design`). This DS is **byte-identical** to it;
> the standard adds the **canonical contract** without touching the source files.

## 1. One base, two vocabularies

There is **one** Tailwind 4 base entry: `design/styles.tailwind.css` (mirror of the
reference `styles.css`). It imports, in order:

```
tailwindcss → theme.css → tokens/index.css → tokens/standard.css → fonts/font-faces.css
```

Then two vocabularies resolve on the same tokens:

| Vocabulary | Where | Use |
|---|---|---|
| **Canonical (portable)** | `tokens/standard.css` (`--bg`, `--surface`, `--fg`, `--accent`, `--success`, `--warn`, `--danger`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--elev-*`, `--motion-*`) | Generic components; portable across Akuri-OMA packages |
| **Full (Akuri)** | `tokens/**` (`--ds-*`: colors, surfaces, state, data-viz, motion, shadow, z-index, design-mode) | Brand specifics (FAB, operational states, shell gradients) |

A consumer may use **either**. Standard utilities available after the base import:
`bg-bg · bg-surface · bg-surface-warm · text-fg · text-fg-2 · text-muted · text-meta ·
border-border · border-border-soft · bg-accent · text-accent · bg-success/warn/danger ·
font-display/body · text-xs…4xl · leading-body/tight · tracking-display`.

## 2. The single source of truth

`tokens/primitives/colors.css` is the **only** file allowed to contain literal colors
(hex/rgb/named). Everything else — scales, semantic tokens, the canonical contract and
every Tailwind utility — derives from its **anchors** (`--ds-color-brand-primary`,
`--ds-color-brand-accent`, …) via `color-mix(in oklab, …)`. Change an anchor once; the
whole system re-derives.

Naming is **by use, never by hue**: `--ds-color-brand-primary`, not `--ds-color-teal`.
The hue is an implementation detail.

## 3. Layer direction (enforced)

```
tokens/primitives  →  tokens/composites  →  components  →  ux
```

A primitive **never** references a composite; composites reference downward only.
`tokens/standard.css` is a **bridge** (composite): it references primitives/composites
and declares no literals. `ux-*` depends on `ds-*`; never the reverse.

## 4. Rules of expression (standard)

- **Tokens only.** No literal color/space/size in components; use `var(--ds-*)` or the
  canonical names (rule `ds-tokens-only` + the design pack's `design-quality`).
- **No raw Tailwind palette.** Do not write `bg-slate-800`, `text-indigo-600`,
  `border-emerald-200`, `text-amber-500`…; the palette is **not** the contract. Use a
  semantic utility (`bg-surface`, `text-muted`, `bg-accent`) or `--ds-*`. (Enforced by the
  design pack's `design-standard` rule.)
- **One accent per screen.** `--accent` = primary teal (actions, focus, one focal point).
  Value accents (gold) use `--ds-color-brand-accent` sparingly.
- **Compact type scale** (body 12px; caption/button/label 10px; mobile 10/9px).
- **OMA structure.** Pages compose the canonical ds-container tree
  (`page → area → row/block → section → subsection → content`); no manual `<main>/<section>` layout.

## 5. How to adopt

```css
/* any Tailwind-4 consumer */
@import 'path/to/design/styles.tailwind.css';
```

…then express the UI in **standard** utilities (`bg-surface`, `text-fg`, `bg-accent`) or
`--ds-*`, and run the design pack gate (`design_detect`) to prove it.
