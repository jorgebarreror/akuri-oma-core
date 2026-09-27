#!/usr/bin/env ts-node
/**
 * Tool: check-operation-controllers
 * en: Verifies operation controllers are grouped by subdomain
 *     (controllers/<subdomain>/<case>.controller.ts, e.g. controllers/geo/). Operation
 *     controllers in the controllers/ root are a WARNING.
 * es: Verifica que los operation controllers se agrupan por subdominio.
 * USAGE: ts-node check-operation-controllers.ts <controllers-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no operation endpoints (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-operation-controllers.ts <controllers-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no controllers/ — nothing to audit.'); process.exit(0); }

// controllers directly in the root that are NOT crud/lifecycle = operation endpoints in the root
const rootControllers = fs.readdirSync(dir)
  .filter(f => /\.controller\.ts$/.test(f) && !f.endsWith('.spec.ts') && !/\.(crud|lifecycle)\.controller\.ts$/.test(f));

if (rootControllers.length > 0) {
  console.log(`FAIL: operation controller(s) in the controllers/ root (not grouped by subdomain): ${rootControllers.join(', ')}.`);
  process.exit(1);
}

// find all subdomain controller files recursively under subdirectories
const findControllers = (d: string, depth: number): string[] => {
  if (depth > 3) return [];
  const out: string[] = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) out.push(...findControllers(p, depth + 1));
    else if (/\.controller\.ts$/.test(e.name) && !e.name.endsWith('.spec.ts')) out.push(p);
  }
  return out;
};

const subdirs = fs.readdirSync(dir, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .map(e => e.name);

const opControllers = subdirs.flatMap(s => findControllers(path.join(dir, s), 1));
const anyInSub = subdirs.some(s => fs.readdirSync(path.join(dir, s), { withFileTypes: true }).some(e => e.isDirectory() || e.isFile()));

if (subdirs.length > 0 && !anyInSub) {
  console.log(`FAIL: subdomain folder(s) exist but contain no content: ${subdirs.join(', ')}.`);
  process.exit(1);
}
console.log(opControllers.length > 0
  ? `PASS: ${opControllers.length} operation controller(s) grouped by subdomain (${subdirs.join(', ')}).`
  : 'PASS: no operation endpoints — valid.');