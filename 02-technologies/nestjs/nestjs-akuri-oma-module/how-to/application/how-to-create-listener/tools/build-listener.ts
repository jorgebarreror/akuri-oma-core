#!/usr/bin/env ts-node
/**
 * Builder: build-listener (local how-to-create-listener)
 * en: Deterministic builder. Constructs `application/listeners/<entity>.<action>.listener.ts`
 *     — an @Injectable EventEmitter2 listener subscribing via the shared DOMAIN_EVENTS
 *     constants (no magic strings), co-located handler. Idempotent, non-destructive.

 * es: Builder determinista. Construye un listener @Injectable de EventEmitter2 que se
 *     suscribe vía las constantes DOMAIN_EVENTS compartidas(sin magic strings).
 * USAGE: ts-node build-listener.ts --module-dir <abs> --entity <kebab> --event <Action>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToCamel, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const flavor = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const action = arg(process.argv.slice(2), 'event');

if (!moduleDir || !entity || !action) {
  console.error('USAGE: build-listener.ts --module-dir <abs> --entity <kebab> --event <Action>');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const handler = `${pascal}${action}Listener`;

const content = `${jdoc([
  biling(`${handler} — reacts to the ${pascal} ${action} domain event.`,
    `${handler} — reacciona al evento de dominio ${pascal} ${action}.`),
  biling('Subscribes via shared DOMAIN_EVENTS constants (rule listener-constants).',
    'Se suscribe vía constantes DOMAIN_EVENTS compartidas(regla listener-constants).'),
])}
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { DOMAIN_EVENTS } from '@/shared/events/domain-events.constants';
import { ${pascal}${action}Event } from '${path.relative(
  path.join(moduleDir, 'application', 'listeners'),
  path.join(moduleDir, 'domain', 'events', `${snake}.events`),
).replace(/\\/g, '/')}';

@Injectable()
export class ${handler} {
  @OnEvent(DOMAIN_EVENTS.${snake.toUpperCase()}_${action.toUpperCase()})
  async handle(event: ${pascal}${action}Event): Promise<void> {
    // implement: react to ${kebabToCamel(entity)}Id = event.${kebabToCamel(entity)}Id
  }
}
`;

const file = path.join(moduleDir, 'application', 'listeners', `${snake}.${kebabize(action)}.listener.ts`);
const ok = applyArtifact(flavor, file, content);
console.log('Verify with check-listener-constants');
finish(ok);

function kebabize(s: string): string {
  return s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}