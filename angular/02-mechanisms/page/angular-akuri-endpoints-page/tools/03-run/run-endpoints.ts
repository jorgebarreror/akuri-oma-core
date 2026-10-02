#!/usr/bin/env ts-node
/** Tool: run-endpoints — STEP 03 (Stage 1, FUNCIONAL). Deterministically probes the page's
 *  endpoints against a LIVE backend (or swagger/mock base) — NO graphical UI. For each
 *  endpoint declared in the page data-services it issues the real HTTP request and records the
 *  observed status. Optional expectations JSON (docs/testing/endpoints/expectations.json) can
 *  encode [{"method","path","status"}] for exact status matching; without it, 2xx = PASS.
 *  Writes a machine-readable results file (default: <pageRoot>/docs/reports/latest-stage1.json).
 *  EXIT 0=all PASS, 1=any FAIL, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';
import { loadPage, declaredEndpoints, reportsDir } from '../lib/common';

const pageRoot = process.argv[2];
const baseArg = process.argv.find(a => a.startsWith('--base='));
const outArg = process.argv.find(a => a.startsWith('--out='));
const base = baseArg ? baseArg.slice('--base='.length) : '';
if (!pageRoot || !base) {
  console.error('USAGE: run-endpoints.ts <pageRoot> --base=<apiBase> [--out=<results.json>]');
  process.exit(2);
}
const out = outArg ? outArg.slice('--out='.length) : path.join(reportsDir(pageRoot), 'latest-stage1.json');

const pf = loadPage(pageRoot);
// Source of truth: expectations.json when present (api-sdk pages), else static scan.
const hits = declaredEndpoints(pf);
if (hits.length === 0) {
  console.log('FAIL: no endpoints declared (expectations.json or scanEndpoints).');
  process.exit(1);
}

// Expectations source = declaredEndpoints (status/body per entry).
interface Result { tool: string; domain: string; status: string; message: string; method: string; path: string; expected?: number; observed?: number }
const results: Result[] = [];
const timeoutMs = 8000;

(async () => {
  for (const h of [...new Map(hits.map(h => [h.method + ' ' + h.path, h])).values()]) {
    const url = base.replace(/\/+$/, '') + '/' + h.path.replace(/^\/+/, '');
    const expected = h.status ?? null;
    const ok = (code: number) => expected === null ? (code >= 200 && code < 300) : code === expected;
    const init: RequestInit = { method: h.method, signal: undefined as any, headers: { 'content-type': 'application/json' } };
    if (h.body !== undefined) init.body = typeof h.body === 'string' ? h.body : JSON.stringify(h.body);
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), timeoutMs);
      init.signal = ctrl.signal;
      const res = await fetch(url, init).catch(e => { throw e; });
      clearTimeout(t);
      const code = res.status;
      const pass = ok(code);
      results.push({
        tool: 'run-endpoints', domain: 'functional', status: pass ? 'PASS' : 'FAIL',
        message: `${h.method} ${h.path} → ${code}${expected !== null ? ` (expected ${expected})` : ''}`,
        method: h.method, path: h.path, expected: expected ?? undefined, observed: code,
      });
      console.log(`${pass ? 'PASS' : 'FAIL'}: [run-endpoints/functional] (${pf.name}) ${h.method} ${h.path} → ${code}`);
    } catch (e: any) {
      results.push({
        tool: 'run-endpoints', domain: 'functional', status: 'FAIL',
        message: `${h.method} ${h.path} → ERROR ${e?.name === 'AbortError' ? '(timeout)' : String(e?.message ?? e)}`,
        method: h.method, path: h.path, expected: expected ?? undefined,
      });
      console.log(`FAIL: [run-endpoints/functional] (${pf.name}) ${h.method} ${h.path} → ERROR ${e?.message ?? e}`);
    }
  }

  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ page: pf.name, base, results, verdict: results.some(r => r.status === 'FAIL') ? 'FAIL' : 'PASS' }, null, 2), 'utf8');
  console.log(`WRITE: ${out}`);
  const fails = results.filter(r => r.status === 'FAIL').length;
  console.log(`--- STAGE 1: ${results.length - fails}/${results.length} PASS (base=${base}) ---`);
  process.exit(fails ? 1 : 0);
})();