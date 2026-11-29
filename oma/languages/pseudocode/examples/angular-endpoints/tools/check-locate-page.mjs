#!/usr/bin/env node
import { existsSync } from 'node:fs';
import path from 'node:path';
import { dataServices } from './lib/endpoints.mjs';
import { arg, reporter } from './lib/report.mjs';

const root = arg('root');
if (!root) {
  process.stderr.write('usage: check-locate-page --root=<pageRoot>\n');
  process.exit(2);
}

const r = reporter('check-locate-page', root);
const stem = path.basename(root);
const pageFile = path.join(root, `${stem}.page.ts`);

if (existsSync(pageFile)) r.pass('entry', `page '${stem}' found`, pageFile);
else r.fail('entry', `page '${stem}' not found`, pageFile);

const services = dataServices(root);
if (services.length === 0) r.fail('data-services', 'no data-services — nothing to evaluate at endpoint level');
else r.pass('data-services', `${services.length} data-service(s) to evaluate`);

process.exit(0);
