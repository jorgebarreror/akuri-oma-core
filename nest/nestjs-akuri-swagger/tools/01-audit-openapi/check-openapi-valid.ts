#!/usr/bin/env ts-node
/**
 * Tool: check-openapi-valid
 * en: Audits the OpenAPI document structure: parses it, counts paths and
 *     operations, and flags operations missing summary/description or a
 *     responses block. Deterministic: reports a numeric gap list or PASS.
 * es: Audita la estructura del documento OpenAPI: lo parsea, cuenta paths y
 *     operaciones, y señala operaciones sin summary/description o sin responses.
 * USAGE: ts-node check-openapi-valid.ts <openapi-path-or-url>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import { finish, loadOpenApi, verbsOf } from '../../lib/tsgen';

const ref = process.argv[2];
if (!ref) {
  console.error('USAGE: check-openapi-valid.ts <openapi-path-or-url>');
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

  const paths = doc.paths ?? {};
  const opCount: Record<string, number> = {};
  const missingSummary: string[] = [];
  const missingResponses: string[] = [];

  for (const p of Object.keys(paths)) {
    for (const m of verbsOf(paths[p])) {
      const op = paths[p][m];
      opCount[m] = (opCount[m] ?? 0) + 1;
      if (!op.summary && !op.description) missingSummary.push(`${m.toUpperCase()} ${p}`);
      if (!op.responses || typeof op.responses !== 'object') {
        missingResponses.push(`${m.toUpperCase()} ${p}`);
      }
    }
  }

  const total = Object.values(opCount).reduce((a, b) => a + b, 0);
  console.log(`INFO: OpenAPI ${from}: ${Object.keys(paths).length} paths, ${total} operations`);
  console.log(`INFO: by verb: ${Object.entries(opCount).map(([v, n]) => `${v}=${n}`).join(' ')}`);

  const failures: string[] = [];
  if (total === 0) {
    failures.push('no operations found');
  }
  if (missingSummary.length > 0) {
    failures.push(`${missingSummary.length} operations missing summary/description`);
    for (const s of missingSummary.slice(0, 10)) console.log(`  WARN: no summary: ${s}`);
  }
  if (missingResponses.length > 0) {
    failures.push(`${missingResponses.length} operations missing responses`);
    for (const s of missingResponses.slice(0, 10)) console.log(`  WARN: no responses: ${s}`);
  }

  if (failures.length > 0) {
    finish(false, `FAIL: ${failures.join('; ')}`);
  }
  finish(true, `PASS: OpenAPI document well-formed (${Object.keys(paths).length} paths, ${total} ops)`);
})();