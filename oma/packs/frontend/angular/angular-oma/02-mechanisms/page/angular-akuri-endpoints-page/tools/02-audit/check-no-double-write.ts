#!/usr/bin/env ts-node
/** Tool: check-no-double-write — STEP 02 (ÁREA A, transversal). Enforces the NO-DOUBLE-WRITE
 *  rule at endpoint level: the API base URL and the endpoint path are declared ONCE (resolved
 *  from a single sdk/env/interceptor). Duplicated base literals or repeated full URLs across
 *  data-services are a contract-drift risk and are ABORTED.
 *  Also flags identical path strings hardcoded in >1 data-service with the SAME method (DRY).
 *  EXIT 0=PASS, 1=FAIL/WARN, 2=usage. */
import { loadPage, dataServices, scanEndpoints, Reporter } from '../lib/common';
import * as fs from 'fs';
import * as path from 'path';

const pageRoot = process.argv[2];
if (!pageRoot) { console.error('USAGE: check-no-double-write.ts <pageRoot>'); process.exit(2); }

const pf = loadPage(pageRoot);
const rep = new Reporter('check-no-double-write', pf.name, 'contract');
const ds = dataServices(pf);
// api-sdk flag: when the page declares its contract via expectations.json the HTTP base and
// path are resolved ONCE by the sdk/env/interceptor, NOT per data-service → no-double-write holds.
const apiSdk = fs.existsSync(path.join(pageRoot, 'docs', 'testing', 'endpoints', 'expectations.json'));

// 1) multiple absolute-looking base URLs → double declaration of the base.
const bases = new Map<string, string[]>();
for (const d of ds) {
  const re = /(https?:\/\/[^\s'"`)]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d.content))) {
    const b = m[1].replace(/\/+$/, '');
    if (!bases.has(b)) bases.set(b, []);
    bases.get(b)!.push(d.rel);
  }
}
if (apiSdk) {
  rep.info('API base resolved once via api-sdk/env — no base literal in data-services expected.');
} else if (bases.size > 1) {
  rep.fail(`API base declared ${bases.size}× (double-write): ${[...bases.keys()].join(' | ')}. Resolve once via sdk/env/interceptor.`);
} else if (bases.size === 1) {
  rep.pass(`API base declared once: ${[...bases.keys()][0]}.`);
} else {
  rep.warn('no absolute API base found — verify it is resolved once by the api-sdk/env (no per-service literal).');
}

// 2) duplicated (method,path) pairs across data-services → DRY violation.
const seen = new Map<string, { file: string; line: number }[]>();
for (const h of scanEndpoints(pf)) {
  const key = `${h.method} ${h.path}`;
  if (!seen.has(key)) seen.set(key, []);
  seen.get(key)!.push({ file: h.file, line: h.line });
}
for (const [k, locs] of seen) {
  if (locs.length > 1) {
    rep.warn(`endpoint '${k}' declared in ${locs.length} places (${locs.map(l => path.basename(l.file) + ':' + l.line).join(', ')}) — single source of truth required (no double-write of the contract).`);
  }
}

console.log(`--- ${rep.failed} FAIL, ${rep.warns} WARN ---`);
process.exit(rep.failed || rep.warns ? 1 : 0);