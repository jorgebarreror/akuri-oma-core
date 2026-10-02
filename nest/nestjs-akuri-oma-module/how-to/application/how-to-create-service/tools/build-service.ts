#!/usr/bin/env ts-node
/**
 * Builder: build-service (local how-to-create-service)
 * en: Deterministic builder. Constructs `application/services/<entity>.service.ts` — an
 *     @Injectable application service for shared logic across use-cases (optional layer:
 *     valid only when shared logic exists). Idempotent, non-destructive。
 * es: Builder determinista. Construye un servicio de aplicación @Injectable para lógica
 *     compartida entre use-cases(Capa opcional: válido solo si existe lógica compartida)。
 * USAGE: ts-node build-service.ts --module-dir <abs> --entity <kebab>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');

if (!moduleDir || !entity) {
  console.error('USAGE: build-service.ts --module-dir <abs> --entity <kebab>');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);

const content = `${jdoc([
  biling(`${pascal}Service — application service for ${pascal} shared logic.`,
    `${pascal}Service — servicio de aplicación para lógica compartida de ${pascal}.`),
])}
import { Injectable } from '@nestjs/common';

@Injectable()
export class ${pascal}Service {
  // implement: shared logic invoked by two or more use-cases — else remove the service.
}
`;

const file = path.join(moduleDir, 'application', 'services', `${snake}.service.ts`);
const ok = applyArtifact(action, file, content);
console.log('Verify with check-services (INFO — valid when no shared logic)');
finish(ok);