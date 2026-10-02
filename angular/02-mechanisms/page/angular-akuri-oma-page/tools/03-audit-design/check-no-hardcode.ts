#!/usr/bin/env ts-node
/**
 * Tool: check-no-hardcode — rule no-hardcode (DOMAIN: design — ÁREA B)
 * "No inline style="…", no <style> block, no styles: [] in components."
 * USAGE: ts-node check-no-hardcode.ts <pageRoot>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage
 */
import { Reporter, loadPage, walk, read, usage } from '../lib/common';

const arg = process.argv[2];
if (!arg) usage('check-no-hardcode');
const pf = loadPage(arg);
const rep = new Reporter('check-no-hardcode', pf.name, 'design');

const allFiles = walk(pf.root, ['.ts', '.html']);
let ok = true;

for (const f of allFiles) {
  const rel = f.replace(pf.root + '/', '');
  const c = read(f);

  if (/<style\b/.test(c)) {
    rep.fail('Bloque <style> inline encontrado (prohibido).', rel);
    ok = false;
  }
  if (/styles\s*:\s*\[/.test(c)) {
    rep.fail('styles: [] inline en componente (prohibido).', rel);
    ok = false;
  }
  const styleAttr = c.match(/style\s*=\s*(['"])([\s\S]*?)\1/g);
  if (styleAttr) {
    for (const s of styleAttr) {
      if (/#[0-9a-fA-F]|rgb\(|rgba\(|hsl\(|oklch\(|\dpx|\drem|\dem/.test(s)) {
        rep.fail(`Atributo style="…" con valor visual hardcodeado: ${s.slice(0, 50)}`, rel);
        ok = false;
        break;
      }
    }
  }
}

if (ok) rep.pass('Sin estilos inline/hardcodeados.');
process.exit(rep.failed ? 1 : 0);