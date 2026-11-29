#!/usr/bin/env node
// adl-bridge.mjs — the pack's consumer bridge to akuri-adl.
//
// The design language (ADL) is OWNED by akuri-adl. This pack consumes its engine;
// it never restates the grammar, keeps no vocabulary and ships no checker.
//
//   node tools/adl-bridge.mjs check <sketch.adl…> [--data <file>]
//   node tools/adl-bridge.mjs plan  <page.adl> [--layout <file>] [--data <file>] [--out <file>]
//
// Engine root: AKURI_ADL_ROOT, else `$AKURI_ROOT/oma/languages/adl`.
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PACK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = process.env.AKURI_ROOT ?? path.resolve(PACK, '..', '..', '..', '..');
const ENGINE = process.env.AKURI_ADL_ROOT ?? path.join(ROOT, 'oma', 'languages', 'adl');
const BIN = path.join(ENGINE, 'bin', 'adl.mjs');

const [command, ...args] = process.argv.slice(2);

if (!command) {
  process.stderr.write('usage: node tools/adl-bridge.mjs <check|plan> <file.adl> [flags]\n');
  process.exit(64);
}
if (!existsSync(BIN)) {
  process.stderr.write(`akuri-adl engine not found: ${BIN} (set AKURI_ADL_ROOT)\n`);
  process.exit(2);
}

const res = spawnSync(process.execPath, [BIN, command, ...args], { stdio: 'inherit' });
process.exit(res.status ?? 1);
