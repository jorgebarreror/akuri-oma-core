#!/usr/bin/env ts-node
/**
 * Tool: prune-old-runs
 * en: Support. In <audits-dir> (docs/audits/), keeps at most <keep> dated
 *     snapshot folders (audit-YYYYMMDD-*). Older dated runs are DELETED — never
 *     archived (no _archive). Non-dated folders are never deleted (they fail
 *     check-audits-dated instead).
 * es: Soporte. Mantiene como máximo <keep> snapshots fechados; los más antiguos
 *     se ELIMINAN (nunca se archivan). Las carpetas sin fecha no se tocan.
 * USAGE: ts-node prune-old-runs.ts <audits-dir> [keep]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
const keep = parseInt(process.argv[3] || '3', 10);
if (!dir) { console.error('USAGE: prune-old-runs.ts <audits-dir> [keep]'); process.exit(2); }

if (!fs.existsSync(dir)) {
  console.log(`PASS: no audits dir — nothing to prune: ${dir}`);
  process.exit(0);
}

const dated = fs.readdirSync(dir)
  .filter(f => /^audit-\d{8}-\d{6}/.test(f))
  .sort();
if (dated.length <= keep) {
  console.log(`PASS: ${dated.length} dated run(s) ≤ keep ${keep}.`);
  process.exit(0);
}

const toDelete = dated.slice(0, dated.length - keep);
for (const name of toDelete) {
  fs.rmSync(path.join(dir, name), { recursive: true, force: true });
}
console.log(`PASS: deleted ${toDelete.length} old run(s): ${toDelete.join(', ')}.`);