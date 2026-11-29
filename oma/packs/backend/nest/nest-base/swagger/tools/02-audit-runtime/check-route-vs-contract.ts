#!/usr/bin/env ts-node
/**
 * Tool: check-route-vs-contract
 * en: Consistency audit between the NestJS source tree and the OpenAPI
 *     document. Scans controllers for route decorators (@Get/@Post/@Put/
 *     @Patch/@Delete), resolves the controller @Controller('prefix'), applies
 *     the global --prefix (default 'api'), and reports:
 *       - source-only  : controller routes with no matching OpenAPI path
 *       - contract-only: paths declared in OpenAPI with no matching controller route
 *     Deterministic. A source route matches a contract path when
 *     '/<prefix>' + source-route normalizes equal AND the verb is present.
 * es: Auditoría de consistencia entre el árbol NestJS y el documento OpenAPI.
 * USAGE: ts-node check-route-vs-contract.ts <backend-root> <openapi-path-or-url>
 *        [--prefix=<global-prefix>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';
import { arg, finish, loadOpenApi, normalizePath, verbsOf } from '../../lib/tsgen';

const backendRoot = process.argv[2];
const ref = process.argv[3];
const prefix = arg(process.argv.slice(2), 'prefix') ?? 'api';
const exclude = (arg(process.argv.slice(2), 'exclude') ?? 'seed').split(',').map(s => s.trim()).filter(Boolean);
if (!backendRoot || !ref) {
  console.error('USAGE: check-route-vs-contract.ts <backend-root> <openapi-path-or-url> [--prefix=<global-prefix>] [--exclude=<segment1,segment2>]');
  process.exit(2);
}
if (!fs.existsSync(backendRoot)) {
  console.error(`FAIL: backend-root not found: ${backendRoot}`);
  process.exit(2);
}

const VERBS = { Get: 'get', Post: 'post', Put: 'put', Patch: 'patch', Delete: 'delete' } as const;

/** Joins an array of path segments into a normalized absolute path. */
function joinPath(parts: string[]): string {
  const cleaned = parts.map(s => s.replace(/^\/+|\/+$/g, '')).filter(s => s.length > 0);
  const joined = cleaned.join('/');
  return '/' + joined;
}

function collectRoutes(dir: string): { verb: string; route: string; file: string }[] {
  const out: { verb: string; route: string; file: string }[] = [];
  const walk = (d: string): void => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) {
        if (e.name === 'node_modules' || e.name === 'dist' || e.name.startsWith('.')) continue;
        walk(p);
      } else if (/\.controller\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) {
        const c = fs.readFileSync(p, 'utf8');
        const ctl = c.match(/@Controller\(['"]([^'"]*)/)?.[1] ?? '';
        for (const [verb, deco] of Object.entries(VERBS)) {
          const re = new RegExp(`@${verb}\\(\\s*(['"])?([^'"]*)\\1\\s*|@${verb}\\(\\)`, 'g');
          let m;
          while ((m = re.exec(c))) {
            const route = m[1] && m[2] ? m[2] : '';
            const full = joinPath([ctl, route]);
            out.push({ verb: deco, route: full, file: p });
          }
        }
      }
    }
  };
  walk(dir);
  return out;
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

  const contractPaths: Record<string, string[]> = {};
  for (const p of Object.keys(doc.paths ?? {})) {
    contractPaths[normalizePath(p)] = verbsOf(doc.paths[p]);
  }

  const srcRoutes = collectRoutes(backendRoot);
  const withPrefix = (route: string): string => normalizePath(joinPath([prefix, route]));

  const sourceOnly: string[] = [];
  for (const r of srcRoutes) {
    const contract = contractPaths[withPrefix(r.route)];
    if (!contract) {
      sourceOnly.push(`${r.verb.toUpperCase()} ${r.route}`);
    } else if (!contract.includes(r.verb)) {
      sourceOnly.push(`${r.verb.toUpperCase()} ${r.route} (contract has ${contract.map(v => v.toUpperCase()).join('/')})`);
    }
  }

  const srcSet = new Set(srcRoutes.map(r => `${r.verb} ${withPrefix(r.route)}`));
  const contractOnly: string[] = [];
  for (const p of Object.keys(contractPaths)) {
    for (const v of contractPaths[p]) {
      if (!srcSet.has(`${v} ${p}`)) contractOnly.push(`${v.toUpperCase()} ${p}`);
    }
  }

  // Dev-only auxiliary segments (default: seed) carry fake data that is created
  // and removed by hand in dev/local and never ships to production. Their
  // source-only routes are reported as DEV-ONLY INFO, not as a blocking FAIL.
  const isDevOnly = (s: string): boolean => {
    const seg = s.split(' ')[1].replace(/^\//, '').split('/')[0];
    return exclude.includes(seg);
  };
  const sourceOnlyDev = sourceOnly.filter(isDevOnly);
  const sourceOnlyReal = sourceOnly.filter(s => !isDevOnly(s));

  console.log(`INFO: ${srcRoutes.length} controller routes in ${backendRoot} (prefix '/${prefix}')`);
  console.log(`INFO: ${Object.keys(contractPaths).length} paths in OpenAPI ${from}`);
  for (const s of sourceOnlyDev.slice(0, 10)) console.log(`  DEV-ONLY: ${s}`);
  for (const s of sourceOnlyReal.slice(0, 20)) console.log(`  SOURCE-ONLY: ${s}`);
  for (const s of contractOnly.slice(0, 20)) console.log(`  CONTRACT-ONLY: ${s}`);
  const overflow = Math.max(0, sourceOnlyDev.length - 10) + Math.max(0, sourceOnlyReal.length - 20) + Math.max(0, contractOnly.length - 20);
  if (overflow > 0) console.log(`  ... and ${overflow} more`);

  if (sourceOnlyReal.length > 0) {
    finish(false, `FAIL: ${sourceOnlyReal.length} controller route(s) missing from OpenAPI. Likely undocumented endpoints.`);
  }
  if (contractOnly.length > 0) {
    finish(false, `FAIL: ${contractOnly.length} path(s) in OpenAPI with no matching controller route. Likely route-404 sources.`);
  }
  if (sourceOnlyDev.length > 0) {
    finish(true, `PASS: contract consistent; ${sourceOnlyDev.length} dev-only route(s) (${exclude.join(',')}) excluded as INFO.`);
  }
  finish(true, `PASS: controller routes and OpenAPI contract consistent (${Object.keys(contractPaths).length} paths).`);
})();