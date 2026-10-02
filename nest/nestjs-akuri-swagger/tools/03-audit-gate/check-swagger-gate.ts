#!/usr/bin/env ts-node
/**
 * Tool: check-swagger-gate
 * en: Deterministic final gate. Consumes the smoke-audit JSON report
 *     (--report=<file>) and the consistency result (--consistent=pass|fail) and
 *     requires: 0 route-404, 0 server-error, 0 timeout, 0 network-error, and
 *     consistency PASS. Business-404 are expected (fake id) and never fail.
 * es: Gate final determinista. Consume el reporte JSON del smoke test y exige
 *     0 route-404 / 0 5xx / 0 timeout y consistencia PASS.
 * USAGE: ts-node check-swagger-gate.ts --report=<file> --consistent=<pass|fail>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import { arg, finish } from '../../lib/tsgen';

const reportFile = arg(process.argv.slice(2), 'report');
const consistent = arg(process.argv.slice(2), 'consistent');
if (!reportFile || !consistent) {
  console.error('USAGE: check-swagger-gate.ts --report=<file> --consistent=<pass|fail>');
  process.exit(2);
}

const ok = (v: string) => v === 'pass' || v === 'PASS';
if (!fs.existsSync(reportFile)) {
  finish(false, `FAIL: report file not found: ${reportFile}`);
}

const report = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
const t = report.totals ?? {};
const fails: string[] = [];
if ((t.route404 ?? 0) > 0) fails.push(`${t.route404} route-404`);
if ((t.serverError ?? 0) > 0) fails.push(`${t.serverError} server-error(5xx)`);
if ((t.timeout ?? 0) > 0) fails.push(`${t.timeout} timeout`);
if ((t.networkError ?? 0) > 0) fails.push(`${t.networkError} network-error`);
if (!ok(consistent)) fails.push(`consistency check is ${consistent}`);

console.log(`INFO: gate counts — route404=${t.route404 ?? 0} 5xx=${t.serverError ?? 0} timeout=${t.timeout ?? 0} business404=${t.business404 ?? 0} ok=${t.ok ?? 0}`);
if (fails.length > 0) {
  finish(false, `FAIL: gate FAIL: ${fails.join('; ')}.`);
}
finish(true, 'PASS: swagger gate — no route-404, no 5xx, no timeout, contract consistent.');