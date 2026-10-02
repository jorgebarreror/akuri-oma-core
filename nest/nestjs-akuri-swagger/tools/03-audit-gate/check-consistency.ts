#!/usr/bin/env ts-node
/**
 * Tool: check-consistency
 * en: Verifies that a smoke report was produced against the SAME base-url and
 *     openapi-ref as the current audit target. Guards against reusing a stale
 *     report from a different backend or a different OpenAPI document.
 * es: Verifica que un reporte smoke se produjo contra el MISMO base-url y
 *     openapi-ref que el objetivo actual de la auditoría.
 * USAGE: ts-node check-consistency.ts --smoke=<report.json> --base=<url> --ref=<url>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import { arg, finish } from '../../lib/tsgen';

const smokeFile = arg(process.argv.slice(2), 'smoke');
const base = arg(process.argv.slice(2), 'base');
const ref = arg(process.argv.slice(2), 'ref');
if (!smokeFile || !base || !ref) {
  console.error('USAGE: check-consistency.ts --smoke=<report.json> --base=<url> --ref=<url>');
  process.exit(2);
}
if (!fs.existsSync(smokeFile)) {
  finish(false, `FAIL: smoke report not found: ${smokeFile}`);
}

const report = JSON.parse(fs.readFileSync(smokeFile, 'utf8'));
const norm = (u: string): string => (u ?? '').replace(/\/+$/, '');
const problems: string[] = [];
if (!report.base) problems.push('report has no base');
if (norm(report.base) !== norm(base)) problems.push(`base mismatch: report=${report.base} target=${base}`);
if (!report.openapi) problems.push('report has no openapi');
if (norm(report.openapi) !== norm(ref)) problems.push(`openapi mismatch: report=${report.openapi} target=${ref}`);
if (typeof report.totals?.operations !== 'number') problems.push('report has no totals.operations');

if (problems.length > 0) {
  finish(false, `FAIL: smoke report is not consistent with the audited target: ${problems.join('; ')}`);
}
finish(true, `PASS: smoke report consistent with ${base} / ${ref}.`);