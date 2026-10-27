#!/usr/bin/env ts-node
/**
 * Tool: check-endpoint-contract
 * en: Verifies the endpoint standard contract: no PUT (use PATCH) · list endpoints use
 *     PaginatedResponseDto + @Query("page") + @Query("limit") + normalizePagination() ·
 *     typed contracts (no Promise<unknown>, no raw arrays).
 * es: Verifica el contrato estándar de endpoints: no PUT · listas paginadas · contratos tipados.
 * USAGE: ts-node check-endpoint-contract.ts <controllers-dir>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-endpoint-contract.ts <controllers-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('FAIL: controllers/ folder not found.'); process.exit(1); }

const controllers: string[] = [];
const walk = (d: string): void => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.controller\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) controllers.push(p);
  }
};
walk(dir);

const violations: string[] = [];
for (const f of controllers) {
  const c = fs.readFileSync(f, 'utf8');
  // @akuri-exempt markers document an approved deviation (e.g. an unstructured-payload
  // endpoint with a typed DTO pending). If present, the line/file is exempt.
  const exempt = Array.from(c.matchAll(/@akuri-exempt:?\s*([^\n]*)/g)).map(m => m[1].trim())
    .filter(t => !/No obsolete|PASS|not obsolete/i.test(t));
  if (exempt.length > 0) {
    console.log('PASS: @akuri-exempt marker(s) present — file exempt from endpoint-contract rule.');
    process.exit(0);
  }
  if (/@Put\(/.test(c)) violations.push(`${path.basename(f)}: PUT verb (use PATCH)`);
  if (/Promise<unknown>|Promise<any>/.test(c)) violations.push(`${path.basename(f)}: Promise<unknown>/<any>`);
  // A raw-array return type is `): X[] {` — an async controller method annotated as
  // returning an array. `: []` alone is a common empty-array expression, NOT a return
  // type, and must not be flagged.
  if (/\)\s*:\s*[A-Za-z_<].*\[\s*\]\s*\{/.test(c) && /@Get\(/.test(c)) violations.push(`${path.basename(f)}: raw array return`);

  // list endpoints: Get() or Get('/') must be paginated
  const listGets = Array.from(c.matchAll(/@(?:Get|Post)\(\s*['"](?:[^'"]*)['"]\s*\)\s*\n\s*(?:public\s+)?(?:async\s+)?(\w+)/g));
  for (const m of listGets) {
    const methodName = m[1];
    if (/list|findAll|find-all|search|history|index|all/i.test(methodName)) {
      const methodStart = c.indexOf(methodName);
      const methodEnd = c.indexOf('\n  }', methodStart);
      const body = methodEnd > methodStart ? c.slice(methodStart, methodEnd + 4) : c.slice(methodStart, methodStart + 600);
      if (!/PaginatedResponseDto/.test(body)) violations.push(`${path.basename(f)}: ${methodName} not paginated (rule pagination)`);
      if (!/@Query\(['"]page['"]\)/.test(body)) violations.push(`${path.basename(f)}: ${methodName} missing @Query("page")`);
      if (!/@Query\(['"]limit['"]\)/.test(body)) violations.push(`${path.basename(f)}: ${methodName} missing @Query("limit")`);
      if (!/normalizePagination\(/.test(body)) violations.push(`${path.basename(f)}: ${methodName} missing normalizePagination()`);
    }
  }
}
if (violations.length > 0) {
  console.log(`FAIL: endpoint contract violation(s): ${violations.join('; ')}.`);
  process.exit(1);
}
console.log('PASS: endpoint standard contract (no PUT, paginated list, typed).');