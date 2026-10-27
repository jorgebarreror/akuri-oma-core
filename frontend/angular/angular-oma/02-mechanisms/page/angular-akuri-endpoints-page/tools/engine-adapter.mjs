#!/usr/bin/env node
// engine-adapter.mjs — translate akuri-oma engine flags to this mechanism's tools.
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const MECH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [toolId, ...rest] = process.argv.slice(2);
const flag = (n) => {
  const a = rest.find((x) => x === `--${n}` || x.startsWith(`--${n}=`));
  return a ? (a.includes('=') ? a.slice(a.indexOf('=') + 1) : '') : '';
};
const TS = (file, positional, extra = []) => ({ file, positional: positional.filter(Boolean), extra });

const MAP = {
  'check-locate-page': () => TS('tools/01-locate-page/check-locate-page.ts', [flag('page-root')]),
  'check-endpoint-contract': () => TS('tools/02-audit/check-endpoint-contract.ts', [flag('page-root')]),
  'check-no-double-write': () => TS('tools/02-audit/check-no-double-write.ts', [flag('page-root')]),
  'run-endpoints': () => TS('tools/03-run/run-endpoints.ts', [flag('page-root')], [`--base=${flag('base')}`]),
  'run-endpoints-gate': () => TS('tools/04-run-gate/run-endpoints-gate.ts', [flag('page-root')], [`--base=${flag('base')}`]),
};

const spec = (MAP[toolId] || (() => null))();
if (!spec) { console.error(`engine-adapter: unknown tool '${toolId}'`); process.exit(2); }
const res = spawnSync('npx', ['ts-node', path.join(MECH, spec.file), ...spec.positional, ...spec.extra], { stdio: 'inherit' });
process.exit(res.status ?? 1);
