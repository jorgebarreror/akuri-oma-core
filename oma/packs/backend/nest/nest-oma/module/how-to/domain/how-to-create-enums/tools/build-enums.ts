#!/usr/bin/env ts-node
/**
 * Builder: build-enums (local how-to-create-enums)
 * en: Deterministic builder. Constructs `domain/enums/<entity>.workflow-status.enum.ts`
 *     (string enum, *WorkflowStatus naming) and, optionally, domain/enums/<name>.enum.ts
 *     for a plain string enum. Idempotent, non-destructive.
 * es: Builder determinista. Construye `domain/enums/<entity>.workflow-status.enum.ts`
 *     (string enum, naming *WorkflowStatus) y, opcionalmente, un enum string plano.
 * USAGE: ts-node build-enums.ts --module-dir <abs> --entity <kebab>
 *        [--plain <name> --values V1,V2]  [--workflow-values TRIALING,SUBSCRIBED,CANCELLED]
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, hasFlag, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const plainName = arg(process.argv.slice(2), 'plain');
const plainValues = arg(process.argv.slice(2), 'values');
const workflowValues = arg(process.argv.slice(2), 'workflow-values');

if (!moduleDir || !entity) {
  console.error('USAGE: build-enums.ts --module-dir <abs> --entity <kebab> [--plain <name> --values V1,V2] [--workflow-values ...]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const wsEnum = `${pascal}WorkflowStatus`;
const wsValues = (workflowValues ?? 'TRIALING,SUBSCRIBED,CANCELLED').split(',').map(s => s.trim()).filter(Boolean);

const wsContent = `${jdoc([
  biling(`${wsEnum} — business workflow states for ${pascal}`, `${wsEnum} — estados de workflow de negocio de ${pascal}`),
  biling('String enum only (Akuri-OMA rule).', 'Solo string enum (regla Akuri-OMA).'),
])}
export enum ${wsEnum} {
${wsValues.map(v => `  ${v} = '${v}',`).join('\n')}
}
`;

const wsFile = path.join(moduleDir, 'domain', 'enums', `${snake}.workflow-status.enum.ts`);
let ok = applyArtifact(action, wsFile, wsContent);

if (hasFlag(process.argv.slice(2), 'plain')) {
  if (!plainName || !plainValues) {
    console.error('USAGE: --plain <name> requires --values V1,V2');
    process.exit(1);
  }
  const plainPascal = kebabToPascal(plainName);
  const plainContent = `${jdoc([
    biling(`${plainPascal} — string enum`, `${plainPascal} — enum de tipo string`),
  ])}
export enum ${plainPascal} {
${plainValues.split(',').map(s => s.trim()).filter(Boolean).map(v => `  ${v} = '${v}',`).join('\n')}
}
`;
  const plainFile = path.join(moduleDir, 'domain', 'enums', `${kebabToSnake(plainName)}.enum.ts`);
  ok = applyArtifact(action, plainFile, plainContent) && ok;
}

console.log('Verify with check-string-enum / check-workflow-enum-naming');
finish(ok);