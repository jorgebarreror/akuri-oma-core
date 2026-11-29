#!/usr/bin/env node
import { dataServices, extractEndpoints } from './lib/endpoints.mjs';
import { arg, reporter } from './lib/report.mjs';

const root = arg('root');
if (!root) {
  process.stderr.write('usage: check-endpoint-contract --root=<pageRoot>\n');
  process.exit(2);
}

const r = reporter('check-endpoint-contract', root);
const endpoints = extractEndpoints(dataServices(root));

if (endpoints.length === 0) {
  r.fail('endpoint-contract', 'no endpoints declared in data-services');
}

for (const e of endpoints) {
  if (/^https?:\/\//i.test(e.rawPath) || !e.rawPath.startsWith('/')) {
    r.fail('endpoint-contract', `${e.method} ${e.rawPath} path must be RELATIVE (base resolved once)`, e.file);
    continue;
  }
  if (!e.type || /\bany\b/.test(e.type)) {
    r.fail('endpoint-contract', `${e.method} ${e.rawPath} request/response must be TYPED (no any)`, e.file);
    continue;
  }
  r.pass('endpoint-contract', `${e.method} ${e.rawPath} <${e.type}>`, e.file);
}

process.exit(0);
