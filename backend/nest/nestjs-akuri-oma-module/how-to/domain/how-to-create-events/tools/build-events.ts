#!/usr/bin/env ts-node
/**
 * Builder: build-events (local how-to-create-events)
 * en: Deterministic builder. Constructs `domain/events/<entity>.events.ts` with one event
 *     class per lifecycle transition (<Entity><Action>Event), each carrying the aggregate id.
 *     Classes only — no magic strings (constants live in the shared DOMAIN_EVENTS catalog).
 *     Idempotent, non-destructive.
 * es: Builder determinista. Construye `domain/events/<entity>.events.ts` con una clase de
 *     evento por transición de ciclo de vida. Solo clases — sin magic strings.
 * USAGE: ts-node build-events.ts --module-dir <abs> --entity <kebab>
 *        [--actions softDelete,archive,restore,suspend]  [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToCamel, kebabToPascal, kebabToSnake, toolAction, ucFirst } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const actions = (arg(process.argv.slice(2), 'actions') ?? 'softDelete,archive,restore,suspend')
  .split(',').map(s => s.trim()).filter(Boolean);

if (!moduleDir || !entity) {
  console.error('USAGE: build-events.ts --module-dir <abs> --entity <kebab> [--actions a,b,c]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const field = `${kebabToCamel(entity)}Id`;

const classes = actions.map(a => {
  const cls = `${pascal}${ucFirst(a)}Event`;
  return `
export class ${cls} {
  constructor(
    public readonly ${field}: string,
  ) {}
}`;
}).join('\n');

const content = `${jdoc([
  biling(`Domain events for the ${pascal} aggregate state changes.`,
    `Eventos de dominio del agregado ${pascal}.`),
  biling('Emitted via EventEmitter2; constants live in the shared DOMAIN_EVENTS catalog.',
    'Emitidos vía EventEmitter2; las constantes viven en el catálogo compartido DOMAIN_EVENTS.'),
])}
${classes}
`;

const file = path.join(moduleDir, 'domain', 'events', `${snake}.events.ts`);
const ok = applyArtifact(action, file, content);
console.log('Verify with check-event-prefix / check-event-constants');
finish(ok);