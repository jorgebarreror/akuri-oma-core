#!/usr/bin/env ts-node
/** Tool: run-ng-build — STEP 06 (build probe, non-blocking). Compiles the Angular workspace and
 *  requires 0 errors. The audit engine lives in tools/ and is excluded from the app tsconfig.
 *  EXIT 0=build green, 1=build errors, 2=usage/error. */
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const platform = process.argv[2];
if (!platform) { console.error('USAGE: run-ng-build.ts <platformRoot> [--project=<angularProject>]'); process.exit(2); }
const projectArg = process.argv.find(a => a.startsWith('--project='));
const ng = path.join(platform, 'node_modules', '.bin', 'ng');
if (!fs.existsSync(ng)) { console.log('FAIL: ng not found at ' + ng + ' — platform not installed. ABORT.'); process.exit(1); }
const args = ['build'];
if (projectArg) args.push(projectArg.slice('--project='.length));
args.push('--delete-output-path');
try {
  const out = String(execFileSync(ng, args, { cwd: platform, encoding: 'utf8' }));
  process.stdout.write(out + '\n');
  console.log('PASS: build green.');
  process.exit(0);
} catch (e: any) {
  process.stdout.write(((e.stdout || '') + (e.stderr || '') + '\n'));
  console.log('FAIL: build errors.');
  process.exit(1);
}