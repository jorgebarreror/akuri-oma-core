#!/usr/bin/env node
/**
 * build.mjs — ZERO-DEPENDENCY build of the Akuri-OMA Angular DS base.
 *
 * Node stdlib only (no tailwindcss, no postcss, no npm install). It inlines the token
 * layer, the canonical contract and the self-hosted fonts, then GENERATES the standard
 * utility classes directly from the tokens, producing a single reusable dist/design.css
 * that works in any browser/Angular/Next/plain-HTML consumer.
 *
 *   node tools/build.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DESIGN = resolve(ROOT, 'design');
const DIST = resolve(ROOT, 'dist');

function inlineCss(file, seen = new Set()) {
  if (seen.has(file) || !existsSync(file)) return '';
  seen.add(file);
  const text = readFileSync(file, 'utf8');
  return text.replace(/@import\s+(?:url\()?\s*['"]([^'")]+)['"]\s*\)?\s*;?/gi, (_m, rel) =>
    /^(https?:)?\/\//.test(rel) ? '' : inlineCss(resolve(dirname(file), rel), seen),
  );
}

const tokens = inlineCss(resolve(DESIGN, 'tokens/index.css'));
const standard = readFileSync(resolve(DESIGN, 'tokens/standard.css'), 'utf8').replace(/@theme\s*\{[\s\S]*?\n\}/g, '');
const fonts = readFileSync(resolve(DESIGN, 'fonts/font-faces.css'), 'utf8');

// ── generate the standard utility layer from the canonical contract ──
const COLOR = ['bg', 'surface', 'surface-warm', 'fg', 'fg-2', 'muted', 'meta', 'border', 'border-soft',
  'accent', 'accent-on', 'accent-hover', 'accent-active', 'success', 'warn', 'danger'];
const TEXT = ['fg', 'fg-2', 'muted', 'meta', 'accent', 'accent-on', 'success', 'warn', 'danger'];
const BORDER = ['border', 'border-soft', 'accent', 'success', 'warn', 'danger'];
const RADII = ['none', 'xs', 'sm', 'md', 'standard', 'lg', 'xl', 'full'];
const FONTS = ['display', 'body', 'sans', 'mono'];
const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl'];
const LEADING = ['body', 'tight'];
const LAYOUT = [['flex', 'display:flex'], ['flex-col', 'flex-direction:column'], ['flex-wrap', 'flex-wrap:wrap'],
  ['row', 'flex-direction:row'], ['items-center', 'align-items:center'], ['items-start', 'align-items:flex-start'],
  ['justify-between', 'justify-content:space-between'], ['justify-center', 'justify-content:center'],
  ['grid', 'display:grid'], ['block', 'display:block'], ['inline-block', 'display:inline-block']];
const spaceKeys = [...tokens.matchAll(/--ds-space-([0-9]+(?:-[0-9]+)?)\s*:/g)].map((m) => m[1]);

const U = [];
const rule = (sel, body) => U.push(`.${sel}{${body}}`);
for (const c of COLOR) rule(`bg-${c}`, `background-color:var(--${c})`);
for (const c of TEXT) rule(`text-${c}`, `color:var(--${c})`);
for (const c of BORDER) rule(`border-${c}`, `border-color:var(--${c})`);
for (const r of RADII) rule(`rounded-${r}`, `border-radius:var(--radius-${r})`);
for (const f of FONTS) rule(`font-${f}`, `font-family:var(--font-${f})`);
for (const s of SIZES) rule(`text-${s}`, `font-size:var(--text-${s})`);
for (const l of LEADING) rule(`leading-${l}`, `line-height:var(--leading-${l})`);
rule('tracking-display', 'letter-spacing:var(--tracking-display)');
rule('text-white', 'color:var(--ds-color-white)');
rule('text-black', 'color:var(--ds-color-black)');
for (const [n, d] of LAYOUT) rule(n, d);
for (const k of spaceKeys) {
  const s = k.replace(/-/g, '\\.');           // 1-5 -> "1\.5"
  rule(`p-${s}`, `padding:var(--ds-space-${k})`);
  rule(`px-${s}`, `padding-left:var(--ds-space-${k});padding-right:var(--ds-space-${k})`);
  rule(`py-${s}`, `padding-top:var(--ds-space-${k});padding-bottom:var(--ds-space-${k})`);
  rule(`pt-${s}`, `padding-top:var(--ds-space-${k})`);
  rule(`pb-${s}`, `padding-bottom:var(--ds-space-${k})`);
  rule(`m-${s}`, `margin:var(--ds-space-${k})`);
  rule(`mt-${s}`, `margin-top:var(--ds-space-${k})`);
  rule(`mb-${s}`, `margin-bottom:var(--ds-space-${k})`);
  rule(`gap-${s}`, `gap:var(--ds-space-${k})`);
}

const base = `html,body{margin:0;padding:0;height:100%}
body{font-family:var(--ds-font-sans);font-size:var(--ds-text-body);line-height:var(--ds-text-body-line);color:var(--ds-surface-body-on);background:var(--ds-surface-body)}`;

const header = `/* Akuri-OMA Angular DS base — self-contained (zero external dependencies).
 * Generated from design/tokens by tools/build.mjs. Tokens + canonical contract + a
 * standard utility layer. Source of truth for colors: design/tokens/primitives/colors.css. */\n`;

mkdirSync(DIST, { recursive: true });
// self-hosted fonts (assets copied next to the bundle)
rmSync(resolve(DIST, 'assets'), { recursive: true, force: true });
cpSync(resolve(DESIGN, 'fonts/assets'), resolve(DIST, 'assets'), { recursive: true });

writeFileSync(resolve(DIST, 'design.css'),
  [header, tokens, '\n', standard, '\n', fonts, '\n/* ── utilities ── */\n', U.join('\n'), '\n', base, '\n'].join(''));

console.log(`WROTE dist/design.css (${U.length} utilities, fonts copied) — zero dependencies`);
