#!/usr/bin/env node
// engine-adapter.mjs — translate akuri-oma engine flags to this mechanism's tools.
// Barrel entries prepend the TOOL_ID (barrel `args:`), then the INVOKE flags follow;
// this adapter spawns the canonical pack tool with the arg shape it expects
// (positional vs --flag), so the mechanism runs through `oma run` unchanged.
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
  'check-locate-page': () => TS('tools/01-locate-page/check-locate-page.ts', [flag('page-root')], [`--kind=${flag('kind') || 'page'}`]),
  'run-page-gate': () => TS('tools/04-run-gate/run-page.ts', [], [`--root=${flag('modules-root')}`, `--page=${flag('page')}`, '--kind=page', `--domain=${flag('domain') || 'both'}`]),
  'run-ng-build': () => TS('tools/05-run-build/run-ng-build.ts', [flag('platform')], flag('project') ? [`--project=${flag('project')}`] : []),
};

const spec = (MAP[toolId] || (() => null))();
if (!spec) {
  console.error(`engine-adapter: unknown tool '${toolId}'`);
  process.exit(2);
}
const res = spawnSync('npx', ['ts-node', path.join(MECH, spec.file), ...spec.positional, ...spec.extra], { stdio: 'inherit' });
process.exit(res.status ?? 1);
