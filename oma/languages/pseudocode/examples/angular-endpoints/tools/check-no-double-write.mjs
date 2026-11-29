#!/usr/bin/env node
import { dataServices, extractEndpoints, normalizePath } from './lib/endpoints.mjs';
import { arg, reporter } from './lib/report.mjs';

const root = arg('root');
if (!root) {
  process.stderr.write('usage: check-no-double-write --root=<pageRoot>\n');
  process.exit(2);
}

const r = reporter('check-no-double-write', root);
const endpoints = extractEndpoints(dataServices(root));
const seen = new Map();

if (endpoints.length === 0) {
  r.info('no-double-write', 'no endpoints declared; nothing to compare');
}

for (const e of endpoints) {
  const key = `${e.method} ${normalizePath(e.rawPath)}`;
  if (seen.has(key)) {
    r.fail('no-double-write', `duplicate endpoint ${key}`, e.file);
  } else {
    seen.set(key, e.file);
    r.pass('no-double-write', `unique ${key}`, e.file);
  }
}

process.exit(0);
