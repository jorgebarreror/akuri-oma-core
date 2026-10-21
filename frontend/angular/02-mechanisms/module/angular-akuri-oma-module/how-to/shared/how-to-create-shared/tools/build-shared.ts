#!/usr/bin/env ts-node
/**
 * Builder: build-module-shared (local how-to-create-shared)
 * en: Deterministic builder. Scaffolds the module shared/ barrel: a shared/
 *     index.ts that re-exports shared elements. Deep structure follows
 *     invesnetwork conventions (shared components are standalone, low-level,
 *     designed by the design system). Idempotent, non-destructive.
 * es: Builder determinista. Scaffolding del barrel shared/ del módulo.
 * USAGE: ts-node build-shared.ts --module-dir <abs> [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, arg, finish, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
if (!moduleDir) {
  console.error('USAGE: build-shared.ts --module-dir <abs> [--action create|audit|fix]');
  process.exit(1);
}

const dirs = ['shared/ui', 'shared/utils'];
let ok = true;
for (const d of dirs) {
  const p = path.join(moduleDir, d);
  switch (action) {
    case 'create':
      fs.mkdirSync(p, { recursive: true });
      console.log(`SCAFFOLD: ${p}/`);
      break;
    case 'fix':
      fs.mkdirSync(p, { recursive: true });
      console.log(`FIXED: ${p}/`);
      break;
    default:
      if (fs.existsSync(p)) console.log(`PASS: ${p}/`);
      else { console.log(`FAIL: missing ${p}/`); ok = false; }
  }
}

const barrel = [
  `export * from './ui';`,
  `export * from './utils';`,
  '',
].join('\n');

ok = applyArtifact(action, path.join(moduleDir, 'shared/index.ts'), barrel) && ok;
console.log('Shared barrel: expand ./ui and ./utils per element; verify with 04-audit-shared.');
finish(ok);