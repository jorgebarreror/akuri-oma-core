// check.mjs — the deterministic norm gates (N01…N11).
//
// The parser (adl.mjs) already guarantees the structural norms (N01, N03, N04,
// N05 via parent rules and the root-block count). This module adds the semantic
// norms; a document PASSes when there are no errors (warnings never fail a run).
//
//   N02  PAGE declares `USES | layout=`
//   N06  nothing hardcoded (no text/color/hex/style/class/font, no literals)
//   N07  every CONTENT/COMPONENT carries `bind=` or `use=`
//   N08  THEME requires `ds=`
//   N09  DATA requires `schema=` or `source=`
//   N10  AREA uses a canonical name
//   N11  every `bind=data.<path>` resolves against the data layer

import { getPath } from './datalite.mjs';
import { DEFAULT_VOCAB } from './adl.mjs';

const HARDCODE_RE = /#[0-9a-fA-F]{3,8}|\b\d+(px|rem|em|vh|vw)\b/;
const FORBIDDEN_ATTRS = new Set(['text', 'color', 'hex', 'style', 'class', 'font']);

export function checkNorms(parsed, { data, vocab = parsed.vocab ?? DEFAULT_VOCAB } = {}) {
  const errors = [...parsed.errors];
  const warnings = [];
  const { root, docType } = parsed;
  const areaNames = new Set(vocab.areas);

  const page = root.children.find((c) => c.kind === 'PAGE');
  const layout = root.children.find((c) => c.kind === 'LAYOUT');

  if (docType === 'page' && page) {
    if (!page.children.some((c) => c.kind === 'USES' && c.attrs.layout)) {
      errors.push('N02: PAGE must declare `USES | layout=<name>`');
    }
    if (!page.children.some((c) => c.kind === 'THEME' && c.attrs.ds)) {
      warnings.push('N08: PAGE has no THEME (no design system selected)');
    }
  }
  if (docType === 'layout' && layout) {
    if (!layout.children.some((c) => c.kind === 'THEME' && c.attrs.ds)) {
      warnings.push('N08: LAYOUT has no THEME (no design system selected)');
    }
  }

  const walk = (node) => {
    for (const child of node.children) {
      if (child.kind === 'AREA') {
        const areaName = String(child.name || child.attrs.name || '').toLowerCase();
        if (areaName && !areaNames.has(areaName)) {
          errors.push(`N10: AREA '${areaName}' is not canonical (${[...areaNames].join(' · ')})`);
        }
      }
      if (child.kind === 'CONTENT' || child.kind === 'COMPONENT') {
        const hasBind = typeof child.attrs.bind === 'string' && child.attrs.bind.length > 0;
        const hasUse = typeof child.attrs.use === 'string' && child.attrs.use.length > 0;
        if (!hasBind && !hasUse) {
          errors.push(`N07: ${child.kind} '${child.name}' (line ${child.line}) is hardcoded — needs bind= or use=`);
        }
      }
      if (child.kind === 'THEME' && !child.attrs.ds) {
        errors.push('N08: THEME requires `ds=<id>`');
      }
      if (child.kind === 'DATA' && !child.attrs.schema && !child.attrs.source) {
        errors.push('N09: DATA requires `schema=` or `source=`');
      }
      for (const [key, value] of Object.entries(child.attrs)) {
        if (FORBIDDEN_ATTRS.has(key)) {
          errors.push(`N06: attribute '${key}' is forbidden (no hardcoded content) at line ${child.line}`);
        }
        if (typeof value === 'string' && HARDCODE_RE.test(value)) {
          errors.push(`N06: literal value '${value}' at line ${child.line}; use a token or a data bind`);
        }
      }
      walk(child);
    }
  };
  walk(root);

  if (data) checkBinds(root, data, errors);

  return { ok: errors.length === 0, errors, warnings, docType };
}

function checkBinds(root, data, errors) {
  const missing = new Set();
  const walk = (node) => {
    for (const child of node.children) {
      const bind = child.attrs?.bind;
      if (typeof bind === 'string' && bind.startsWith('data.')) {
        const value = getPath(data, bind.slice('data.'.length));
        if (value === undefined) missing.add(bind);
      }
      walk(child);
    }
  };
  walk(root);
  for (const bind of missing) errors.push(`N11: bind '${bind}' does not resolve against the data layer`);
}
