#!/usr/bin/env ts-node
/**
 * Builder: build-docs-scaffold (local how-to-document-module)
 * en: Deterministic builder. Scaffolds docs/info/ (01-purpose). The full docs
 *     authoring is covered by how-to-document-module; this how-to only
 *     guarantees the canonical file exists. Idempotent.
 * es: Builder determinista. Scaffolding de docs/info/ (01-purpose). El resto
 *     de documentos se escriben según how-to-document-module.
 * USAGE: ts-node build-docs.ts --module-dir <abs> --module <name>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, finish, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const moduleName = arg(process.argv.slice(2), 'module');

if (!moduleDir || !moduleName) {
  console.error('USAGE: build-docs.ts --module-dir <abs> --module <name> [--action create|audit|fix]');
  process.exit(1);
}

const purpose = [
  '# Propósito del módulo',
  '',
  `> Módulo Angular: **${moduleName}** — rutas, páginas y layouts.`,
  '',
  '## Qué resuelve',
  '',
  'Breve descripción de la responsabilidad del módulo en el frontend.',
  '',
  '## Cómo se compone',
  '',
  '- `pages/` : páginas de la feature (cada página: business + sections + integrators).',
  '- `<module>.routes.ts` : rutas del módulo exportadas como `<MOD>_ROUTES`.',
  '- `shared/` : elementos compartidos del módulo.',
  '',
].join('\n');

const ok = applyArtifact(action, path.join(moduleDir, 'docs/info/01-purpose.md'), purpose);
console.log('Doc scaffold: complete 02-strategies/03-capabilities/04-coherence per naming; run how-to-create-module how-to + 06-audit-docs.');
finish(ok);