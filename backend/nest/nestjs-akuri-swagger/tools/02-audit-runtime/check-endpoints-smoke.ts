#!/usr/bin/env ts-node
/**
 * Tool: check-endpoints-smoke
 * en: Deterministic runtime smoke audit. Iterates every path+verb of an OpenAPI
 *     document, substitutes {param} placeholders with a valid UUID (default
 *     00000000-0000-0000-0000-000000000001), probes the live backend, and
 *     classifies each response:
 *       - 404-route     : route not registered (body 'Cannot' / 'not match')
 *       - 404-business  : route OK, entity not found (id is fake)
 *       - 5xx           : server error
 *       - timeout       : no response within the probe window
 *       - ok            : 2xx/3xx/400/401/403/409/422/429 (route live, input-level answer)
 *     FAIL when any 404-route, 5xx or timeout exists. Optional --json writes a
 *     machine-readable report. Optional --include-ok lists all operations.
 * es: Smoke test determinista en runtime. Clasifica cada endpoint según su respuesta.
 * USAGE: ts-node check-endpoints-smoke.ts <base-url> <openapi-path-or-url>
 *        [--placeholder=<uuid>] [--timeout-ms=<ms>] [--json --out=<file>] [--include-ok]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import {
  arg,
  fillParams,
  finish,
  hasFlag,
  httpProbe,
  isUuid,
  loadOpenApi,
  normalizePath,
  verbsOf,
  writeFile,
} from '../../lib/tsgen';

const base = process.argv[2]?.replace(/\/+$/, '');
const ref = process.argv[3];
const placeholder = arg(process.argv.slice(2), 'placeholder') ?? '00000000-0000-0000-0000-000000000001';
const timeoutMs = Number(arg(process.argv.slice(2), 'timeout-ms') ?? '8000');
const includeOk = hasFlag(process.argv.slice(2), 'include-ok');
const outFile = arg(process.argv.slice(2), 'out');

if (!base || !ref) {
  console.error('USAGE: check-endpoints-smoke.ts <base-url> <openapi-path-or-url> [--placeholder=<uuid>] [--json --out=<file>] [--include-ok]');
  process.exit(2);
}
if (!isUuid(placeholder)) {
  console.error(`USAGE: --placeholder must be a valid UUID (got '${placeholder}') — non-UUID placeholders produce false 500s.`);
  process.exit(2);
}

(async () => {
  let doc, from;
  try {
    const loaded = await loadOpenApi(ref);
    doc = loaded.doc;
    from = loaded.from;
  } catch (e) {
    finish(false, `FAIL: cannot load OpenAPI: ${e.message}`);
  }

  const route404: string[] = [];
  const business404: string[] = [];
  const serverErr: string[] = [];
  const timeouts: string[] = [];
  const networkErr: string[] = [];
  const ok: { verb: string; path: string; status: number }[] = [];
  const other: { verb: string; path: string; status: number }[] = [];
  let total = 0;

  for (const p of Object.keys(doc.paths ?? {}).sort()) {
    const pathItem = doc.paths[p];
    for (const m of verbsOf(pathItem)) {
      total++;
      const url = base + fillParams(normalizePath(p), placeholder);
      let r;
      try {
        r = await httpProbe(url, m, timeoutMs);
      } catch (e) {
        timeouts.push(`${m.toUpperCase()} ${p}`);
        continue;
      }
      const code = r.status;
      if (code >= 500) {
        serverErr.push(`${m.toUpperCase()} ${code} ${p}`);
      } else if (code === 404) {
        const body = r.body.toLowerCase();
        if (body.includes('cannot') || body.includes('not match') || body.includes('route')) {
          route404.push(`${m.toUpperCase()} ${p}`);
        } else {
          business404.push(`${m.toUpperCase()} ${p}`);
        }
      } else if (code === 200 || code === 201 || code === 204) {
        ok.push({ verb: m.toUpperCase(), path: p, status: code });
      } else {
        other.push({ verb: m.toUpperCase(), path: p, status: code });
      }
    }
  }

  const report = {
    base,
    openapi: from,
    placeholder,
    totals: { operations: total, route404: route404.length, business404: business404.length, serverError: serverErr.length, timeout: timeouts.length, ok: ok.length, other: other.length },
    route404,
    business404,
    serverError: serverErr,
    timeouts,
    ok,
    other,
  };

  if (outFile) writeFile(outFile, JSON.stringify(report, null, 2));

  console.log(`INFO: ${total} operations probed against ${base}`);
  console.log(`INFO: 404-route=${route404.length} 404-business=${business404.length} 5xx=${serverErr.length} timeout=${timeouts.length} ok=${ok.length} other=${other.length}`);
  for (const s of route404) console.log(`  404-ROUTE: ${s}`);
  for (const s of serverErr) console.log(`  5xx: ${s}`);
  for (const s of timeouts) console.log(`  TIMEOUT: ${s}`);
  for (const s of networkErr) console.log(`  NET-ERR: ${s}`);
  if (includeOk) for (const o of ok) console.log(`  ok: ${o.verb} ${o.path} -> ${o.status}`);
  for (const o of other.slice(0, 20)) console.log(`  other: ${o.verb} ${o.path} -> ${o.status}`);

  if (route404.length > 0) {
    finish(false, `FAIL: ${route404.length} unregistered route(s) (404 with routing error). Contract declares them but the backend does not serve them.`);
  }
  if (serverErr.length > 0) {
    finish(false, `FAIL: ${serverErr.length} server error(s) (5xx). Probe returned a real 5xx.`);
  }
  if (timeouts.length > 0) {
    finish(false, `FAIL: ${timeouts.length} timeout(s). Probe exceeded ${timeoutMs}ms.`);
  }
  finish(true, `PASS: no route-404 / 5xx / timeout across ${total} operations (${business404.length} business-404 expected with fake id).`);
})();