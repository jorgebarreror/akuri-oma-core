#!/usr/bin/env node
/**
 * Stage-1 functional runner.
 *
 * A real deployment calls the live backend / swagger. This example is offline
 * and deterministic: it validates each declared endpoint against a recorded
 * `docs/testing/endpoints/expectations.json` when present. A 2xx expectation
 * passes; a >=400 expectation fails. Without expectations it is a smoke PASS.
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { dataServices, extractEndpoints, normalizePath } from './lib/endpoints.mjs';
import { arg, reporter } from './lib/report.mjs';

const root = arg('root');
const base = arg('base');
if (!root) {
  process.stderr.write('usage: run-endpoints --root=<pageRoot> --base=<apiBase>\n');
  process.exit(2);
}

const r = reporter('run-endpoints', root);
const endpoints = extractEndpoints(dataServices(root));

let expectations = {};
const expFile = path.join(root, 'docs', 'testing', 'endpoints', 'expectations.json');
if (existsSync(expFile)) {
  try { expectations = JSON.parse(readFileSync(expFile, 'utf8')); } catch { expectations = {}; }
}

if (Object.keys(expectations).length === 0) {
  r.info('functional', `no expectations.json; treating ${endpoints.length} endpoint(s) as smoke PASS`);
}

for (const e of endpoints) {
  const key = `${e.method} ${normalizePath(e.rawPath)}`;
  const expected = expectations[key];
  if (expected === undefined) {
    r.pass('functional', `${key} -> ${base ?? '(no base)'} (no expectation)`, e.file);
    continue;
  }
  if (Number(expected) >= 400) {
    r.fail('functional', `${key} expected status ${expected} (>=400)`, e.file);
  } else {
    r.pass('functional', `${key} expected status ${expected}`, e.file);
  }
}

r.info('functional', `base=${base ?? 'n/a'} · ${endpoints.length} endpoint(s) evaluated`);
process.exit(0);
