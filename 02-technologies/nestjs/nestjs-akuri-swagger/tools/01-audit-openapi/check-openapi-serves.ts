#!/usr/bin/env ts-node
/**
 * Tool: check-openapi-serves
 * en: Verifies the live backend serves the OpenAPI document (GET <base>/explorer-json)
 *     and returns HTTP 200 with JSON. Deterministic: no document, no advance.
 * es: Verifica que el backend en vivo sirve el documento OpenAPI (GET <base>/explorer-json)
 *     y responde HTTP 200 con JSON. Determinista: sin documento, no se avanza.
 * USAGE: ts-node check-openapi-serves.ts <base-url> [--path=<openapi-path>]
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import { arg, finish, httpGet } from '../../lib/tsgen';

const base = process.argv[2];
const docPath = arg(process.argv.slice(2), 'path') ?? '/explorer-json';
if (!base) {
  console.error('USAGE: check-openapi-serves.ts <base-url> [--path=<openapi-path>]');
  process.exit(2);
}

(async () => {
  const url = base.replace(/\/+$/, '') + docPath;
  let r;
  try {
    r = await httpGet(url, 15000);
  } catch (e) {
    finish(false, `FAIL: cannot reach ${url}: ${e.message}`);
  }
  if (r.status !== 200) {
    finish(false, `FAIL: OpenAPI endpoint returned HTTP ${r.status}: ${url}`);
  }
  try {
    const doc = JSON.parse(r.body);
    if (!doc.paths || typeof doc.paths !== 'object') {
      finish(false, `FAIL: body is not an OpenAPI document (no paths object): ${url}`);
    }
  } catch {
    finish(false, `FAIL: body is not valid JSON: ${url}`);
  }
  finish(true, `PASS: OpenAPI served at ${url} (HTTP 200, valid JSON, paths present)`);
})();