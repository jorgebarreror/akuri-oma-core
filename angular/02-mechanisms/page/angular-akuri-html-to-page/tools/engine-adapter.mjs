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
  'check-input': () => ({
    file: 'tools/01-locate-input/check-input.ts',
    positional: [],
    extra: [`--html=${flag('html')}`, `--module-root=${flag('module-root')}`, `--design-system=${flag('design-system')}`, `--api-sdk=${flag('api-sdk')}`].filter((x) => !x.endsWith('=')),
  }),
  'check-proposal': () => TS('tools/02-audit-proposal/check-proposal.ts', [flag('page-root')]),
  'run-html-to-page-gate': () => TS('tools/03-run-gate/run-html-to-page.ts', [], [`--page-root=${flag('page-root')}`, `--domain=${flag('domain') || 'both'}`]),
};

const spec = (MAP[toolId] || (() => null))();
if (!spec) { console.error(`engine-adapter: unknown tool '${toolId}'`); process.exit(2); }
const res = spawnSync('npx', ['ts-node', path.join(MECH, spec.file), ...spec.positional, ...spec.extra], { stdio: 'inherit' });
process.exit(res.status ?? 1);
