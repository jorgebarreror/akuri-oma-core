#!/usr/bin/env ts-node
/**
 * Tool: check-semantic-tokens — rule tokens (DOMAIN: design — ÁREA B)
 * Reads ds.contract.json at runtime. "Styling via var(--ds-*) / var(--color-*) /
 *  color-mix() ONLY; NO var(--oma-*) (legacy); NO raw hex/rgb/hsl except exemptions."
 * USAGE: ts-node check-semantic-tokens.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import * as path from 'path';
import { Reporter, loadPage, loadDsContract, walk, read, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-semantic-tokens');
const pf = loadPage(arg);
const rep = new Reporter('check-semantic-tokens', pf.name, 'design');
const ds = loadDsContract(pf.root);
const allowed = ds.tokens.namespaceAllowed;
const legacy = ds.tokens.namespaceLegacy;
const rawPatterns = ds.tokens.colorLiteralPatternsForbidden;
const exemptions = ds.tokens.colorExemptions;
const hexRe = new RegExp(ds.tokens.hexPatternForbidden, 'i');

const styleFiles = walk(pf.root, ['.scss', '.html', '.css']).filter(f => !/\.spec\./.test(f));
if (styleFiles.length === 0) {
  rep.info('Sin archivos de estilo .scss/.html/.css en la página.');
  process.exit(0);
}

for (const f of styleFiles) {
  const c = read(f);
  const rel = path.relative(pf.root, f);

  for (const ns of legacy) {
    if (c.includes(`var(${ns}`) || c.includes(`var(${ns}`)) {
      rep.fail(`Token legacy ${ns}* usado (prohibido REFUSE TOKEN).`, rel);
    }
  }

  for (const pat of rawPatterns) {
    const escaped = pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(escaped, 'i');
    let m;
    while ((m = re.exec(c))) {
      const slice = c.slice(m.index, m.index + 60);
      if (!exemptions.some(ex => slice.includes(ex))) {
        rep.fail(`Color crudo '${pat}' en línea (FORBID RAW COLOR).`, rel);
        break;
      }
    }
  }

  const hexes = c.match(hexRe);
  if (hexes) {
    for (const h of hexes) {
      if (!exemptions.some(ex => ex.toLowerCase() === h.toLowerCase())) {
        rep.fail(`Color hex crudo ${h} (FORBID RAW COLOR).`, rel);
        break;
      }
    }
  }

  if (/(var\(--[a-z]+-|var\(--oma-)/i.test(c) && !/(var\(--ds-|var\(--color-)/i.test(c)) {
    rep.warn('Estilos que no usan el namespace permitido --ds-*/--color-*.', rel);
  }
}

process.exit(rep.failed ? 1 : 0);