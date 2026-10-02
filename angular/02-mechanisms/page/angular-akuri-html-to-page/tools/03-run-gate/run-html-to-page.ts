#!/usr/bin/env ts-node
/**
 * Tool: run-html-to-page — STEP 05 (GATE).
 * en: Runs the generated page through the DEEP anatomy gate of the sibling mechanism
 *     `angular-akuri-oma-page` (ÁREA A structure + ÁREA B design). This mechanism never
 *     re-implements the page gate: it delegates, so the verdict is the canonical one.
 * es: Ejecuta la página generada contra el gate de `angular-akuri-oma-page` (A + B).
 * USAGE: ts-node run-html-to-page.ts --page-root <abs> [--mechanism <abs>] [--domain=both]
 * EXIT:  0 = PASS (0 FAIL / 0 WARN), 1 = FAIL, 2 = usage
 */
import * as fs from 'fs';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { arg } from '../lib/common';

const argv = process.argv.slice(2);
const pageRootArg = arg(argv, 'page-root') || (argv[0] && !argv[0].startsWith('--') ? argv[0] : undefined);
const mechanism = arg(argv, 'mechanism') || path.resolve(__dirname, '..', '..', '..', 'angular-akuri-oma-page');
const domain = arg(argv, 'domain') || 'both';

if (!pageRootArg) {
  console.error('USAGE: ts-node run-html-to-page.ts --page-root <abs> [--mechanism <abs>] [--domain=both]');
  process.exit(2);
}
const pageRoot = path.resolve(pageRootArg);
const pageStem = path.basename(pageRoot);
// <modulesRoot>/<module>/pages/<page> → modulesRoot is three levels up.
const modulesRoot = path.dirname(path.dirname(path.dirname(pageRoot)));

const runner = path.join(mechanism, 'tools', '04-run-gate', 'run-page.ts');
if (!fs.existsSync(runner)) {
  console.log(`FAIL: no se encontró el gate de angular-akuri-oma-page en ${runner}.`);
  process.exit(1);
}

const localTsNode = path.join(__dirname, '..', '..', 'node_modules', '.bin', 'ts-node');
const tsNode = fs.existsSync(localTsNode) ? localTsNode : 'ts-node';

console.log(`=== HTML→OMA GATE: página '${pageStem}' (modulesRoot=${modulesRoot}) vía ${mechanism} ===`);
try {
  execFileSync(tsNode, [runner, `--root=${modulesRoot}`, `--page=${pageStem}`, `--kind=page`, `--domain=${domain}`],
    { encoding: 'utf8', stdio: 'inherit' });
} catch (e: any) {
  console.log(`FAIL: gate exit ${e.status}.`);
  process.exit(typeof e.status === 'number' ? e.status : 1);
}
console.log('PASS: gate angular-akuri-oma-page (ÁREA A + ÁREA B) — 0 FAIL / 0 WARN.');
process.exit(0);
