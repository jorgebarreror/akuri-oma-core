#!/usr/bin/env ts-node
/**
 * Tool: run-ng-build — STEP 08. Runs the deterministic frontend build and requires 0 errors.
 * The audit engine itself lives in tools/ (plain node/ts-node, no Angular) so it NEVER
 * interacts with the build.
 * USAGE: ts-node run-ng-build.ts <platform> [--project=<name>]
 * EXIT:  0 = build green, 1 = build FAIL, 2 = usage
 */
import * as path from 'path';
import * as fs from 'fs';
import { execFileSync } from 'child_process';

const platform = process.argv[2];
const project = (process.argv.find(a => a.startsWith('--project=')) || '').slice('--project='.length);
if (!platform) { console.error('USAGE: run-ng-build.ts <platform> [--project=<name>]'); process.exit(2); }

const ngBin = path.join(platform, 'node_modules', '.bin', 'ng');
if (!fs.existsSync(ngBin)) {
  console.log('FAIL: ng CLI not found. Aborting the build step.');
  process.exit(1);
}

const args = [ngBin, 'build'];
if (project) args.push(project);
args.push('--delete-output-path');

try {
  execFileSync(args[0], args.slice(1), { cwd: platform, encoding: 'utf8', stdio: ['ignore', 'inherit', 'inherit'] });
} catch (e: any) {
  console.log(`FAIL: build exited with errors (status ${e.status}).`);
  process.exit(1);
}
console.log('PASS: frontend build green (0 errors).');