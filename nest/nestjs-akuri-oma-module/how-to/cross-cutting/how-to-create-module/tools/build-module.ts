#!/usr/bin/env ts-node
/**
 * Builder: build-module (local how-to-create-module)
 * en: Deterministic builder. Scaffolds the canonical folder tree of a module
 *     (domain/{entities,enums,errors,events,contracts/{inputs,outputs,ports-repository},ports},
 *     application/{use-cases/{core,lifecycle,operation},listeners,services},
 *     infrastructure/http/{controllers,dtos/{request,response}}, infrastructure/repositories,
 *     docs/{info,info/audits}). Idempotent, non-destructive. Folder scaffold only — artifacts are
 *     produced by the per-element how-tos (audit reports live in docs/audits/ via
 *     how-to-report-audit).
 *     With --registry-mode, lifecycle/ subfolder is NOT scaffolded (handled by LifecycleRegistry).
 * es: Builder determinista. Scaffolding del árbol de carpetas canónico del módulo. Con
 *     --registry-mode, la carpeta lifecycle/ no se crea (manejada por LifecycleRegistry).
 * USAGE: ts-node build-module.ts --module-dir <abs> [--entity <kebab>]
 *        [--registry-mode] [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every directory exists), 1 = FAIL
 */
import * as path from 'path';
import { applyDir, arg, finish, kebabToPascal, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const registryMode = process.argv.includes('--registry-mode');

if (!moduleDir) {
  console.error('USAGE: build-module.ts --module-dir <abs> [--entity <kebab>] [--registry-mode]');
  process.exit(1);
}

const sub = entity ?? 'entity';
const dirs = [
  'domain/entities', 'domain/enums', 'domain/errors', 'domain/events',
  'domain/contracts/inputs', 'domain/contracts/outputs', 'domain/contracts/ports-repository', 'domain/ports',
  'application/use-cases/core',
  // lifecycle/ only scaffolded in file mode (not registry mode)
  ...(registryMode ? [] : ['application/use-cases/lifecycle']),
  'application/use-cases/operation',
  'application/listeners', 'application/services',
  'infrastructure/http/controllers', 'infrastructure/http/dtos/request', 'infrastructure/http/dtos/response',
  'infrastructure/repositories',
  'docs/info', 'docs/audits',
];
let ok = true;
dirs.forEach(d => {
  ok = applyDir(action, path.join(moduleDir, d)) && ok;
});

// A module root needs README + docs/error-catalog (produced by how-to-document-module).
const mode = registryMode ? 'REGISTRY MODE (no lifecycle/ folder — use LifecycleRegistry)' : 'FILE MODE (lifecycle/ folder scaffolded)';
console.log(`SCAFFOLD: ${moduleDir} [${mode}]`);
console.log('Next: run how-to-document-module (docs), then per-element how-tos (entity/enums/errors/contracts/use-cases/endpoint/ports-adapters).');
finish(ok);