#!/usr/bin/env ts-node
/**
 * Tool: build-audit-summary
 * en: Materializes the swagger audit as evidence: creates the dated snapshot
 *     folder docs/audits/audit-<YYYYMMDD-HHMMSS>/ and writes audit.summary.md
 *     derived from the smoke report JSON. STEP 09 ALWAYS RUNS.
 * es: Materializa la auditoría de swagger como evidencia: crea la carpeta de
 *     snapshot datada y escribe audit.summary.md derivado del reporte JSON.
 * USAGE: ts-node build-audit-summary.ts --out=<dir> --report=<file> --verdict=<pass|fail>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';
import { arg, finish, writeFile } from '../../lib/tsgen';

const outDir = arg(process.argv.slice(2), 'out');
const reportFile = arg(process.argv.slice(2), 'report');
const verdict = arg(process.argv.slice(2), 'verdict');
if (!outDir || !reportFile || !verdict) {
  console.error('USAGE: build-audit-summary.ts --out=<dir> --report=<file> --verdict=<pass|fail>');
  process.exit(2);
}
if (!fs.existsSync(reportFile)) {
  finish(false, `FAIL: report file not found: ${reportFile}`);
}

const report = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
const t = report.totals ?? {};
const now = new Date();
const pad = (n: number): string => String(n).padStart(2, '0');
const snapshot = path.join(outDir, `audit-${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}-${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}`);
writeFile(path.join(snapshot, 'audit.summary.md'), [
  `# Swagger Audit Summary`,
  ``,
  `- **Date (UTC):** ${new Date().toISOString()}`,
  `- **Base:** ${report.base}`,
  `- **OpenAPI:** ${report.openapi}`,
  `- **Verdict:** ${verdict.toUpperCase()}`,
  `- **Operations probed:** ${t.operations ?? 0}`,
  `- **route-404:** ${t.route404 ?? 0}  **business-404:** ${t.business404 ?? 0}  **5xx:** ${t.serverError ?? 0}  **timeout:** ${t.timeout ?? 0}  **ok:** ${t.ok ?? 0}  **other:** ${t.other ?? 0}`,
  ``,
  `## route-404 (contract declares, backend does not serve)`,
  ...(report.route404 ?? []).map((s: string) => `- \`${s}\``),
  ``,
  `## 5xx`,
  ...(report.serverError ?? []).map((s: string) => `- \`${s}\``),
  ``,
  `## timeouts`,
  ...(report.timeouts ?? []).map((s: string) => `- \`${s}\``),
].join('\n') + '\n');

// Copy the raw JSON report next to the summary.
const json = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
writeFile(path.join(snapshot, 'smoke-report.json'), JSON.stringify(json, null, 2));

console.log(`WRITE: ${snapshot}/audit.summary.md`);
console.log(`WRITE: ${snapshot}/smoke-report.json`);
finish(true, `PASS: audit snapshot materialized at ${snapshot}`);