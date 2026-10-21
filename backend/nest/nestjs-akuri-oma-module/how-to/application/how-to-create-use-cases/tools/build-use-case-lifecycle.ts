#!/usr/bin/env ts-node
/**
 * Builder: build-use-case-lifecycle (local how-to-create-use-cases — lifecycle)
 * en: Deterministic builder. Constructs lifecycle use-cases for an entity.
 *     - Default: `application/use-cases/lifecycle/<entity>/` with an abstract base and
 *       concrete archive/restore/purge/soft-delete/suspend use-cases, each with execute().
 *     - With --registry-mode: generates NO files; instead outputs a registration snippet
 *       for the module's onModuleInit() method (LifecycleRegistry.register()).
 *     Idempotent, non-destructive.
 * es: Builder determinista. Construye lifecycle use-cases. Con --registry-mode, genera
 *     snippet de registro en lugar de archivos.
 * USAGE: ts-node build-use-case-lifecycle.ts --module-dir <abs> --entity <kebab>
 *        [--ports-dir <rel>] [--actions archive,restore,purge,soft-delete,suspend]
 *        [--registry-mode] [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const portsDir = arg(process.argv.slice(2), 'ports-dir') ?? 'domain/contracts/ports-repository';
const registryMode = process.argv.includes('--registry-mode');
const actions = (arg(process.argv.slice(2), 'actions') ?? 'archive,restore,purge,soft-delete,suspend')
  .split(',').map(s => s.trim()).filter(Boolean);

if (!moduleDir || !entity) {
  console.error('USAGE: build-use-case-lifecycle.ts --module-dir <abs> --entity <kebab> [--ports-dir <rel>] [--registry-mode]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const token = `${kebabToPascal(entity).toUpperCase()}_REPOSITORY`;
const lcDir = path.join(moduleDir, 'application', 'use-cases', 'lifecycle', snake);
const portRel = path.relative(lcDir, path.join(moduleDir, portsDir, `${snake}.repository.port`)).replace(/\\/g, '/');
const eventsRel = path.relative(lcDir, path.join(moduleDir, 'domain', 'events', `${snake}.events`)).replace(/\\/g, '/');
const eventImports = actions.map(a =>
  `import { ${pascal}${ucFirst(a)}Event } from '${eventsRel}';`).join('\n');

// ── Registry mode: output registration snippet, no files ──
if (registryMode) {
  const snippet = `${jdoc([
    biling(`Lifecycle registry registration for ${pascal}.`,
      `Registro de lifecycle registry para ${pascal}.`),
    biling('Add this to the module\'s onModuleInit() method.',
      'Agregar esto al método onModuleInit() del módulo.'),
  ])}
// Add to ${pascal}Module.onModuleInit():
//   this.registry.register({
//     entityName: '${pascal}',
//     repositoryToken: ${token},
//     entityClass: ${pascal},
//   });
`;
  console.log('REGISTRY SNIPPET (add to module onModuleInit):');
  console.log(snippet);
  console.log('No lifecycle use-case files generated (registry mode).');
  console.log('Verify with check-lifecycle-registry');
  finish(true);
  return;
}

// ── File mode: generate lifecycle use-case files (original behavior) ──

const base = `${jdoc([
  biling(`${pascal}LifecycleUseCase — abstract lifecycle base for ${pascal}.`,
    `${pascal}LifecycleUseCase — base abstracta de lifecycle de ${pascal}.`),
  biling('Extends the shared BaseLifecycleUseCase (rule crud-workflow-sets).',
    'Extiende la BaseLifecycleUseCase compartida (regla crud-workflow-sets).'),
])}
import { Inject, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { BaseLifecycleUseCase } from '@/shared/application/use-cases/base-lifecycle.use-case';
import { ${token} } from '${portRel}';
import type { ${pascal}RepositoryPort } from '${portRel}';
import { DOMAIN_EVENTS } from '@/shared/events/domain-events.constants';
${eventImports}

@Injectable()
export abstract class ${pascal}LifecycleUseCase extends BaseLifecycleUseCase {
  protected readonly repo: ${pascal}RepositoryPort;
  protected readonly eventEmitter: EventEmitter2;
  protected orgId: string | null = null;

  constructor(
    @Inject(${token}) repo: ${pascal}RepositoryPort,
    eventEmitter: EventEmitter2,
  ) {
    super();
    this.repo = repo;
    this.eventEmitter = eventEmitter;
  }

${actions.map(a => `  /** ${biling(`${a} the ${pascal}`, `${a} el/la ${pascal}`)} */
  protected async ${a}(id: string, actorId?: string | null): Promise<void> {
    const entity = await this.repo.findById(id);
    if (!entity) return;
    const updated = entity.${a}(actorId ?? 'system');
    await this.repo.save(updated);
    this.eventEmitter.emit(DOMAIN_EVENTS.${snake.toUpperCase()}_${a.toUpperCase()}, new ${pascal}${ucFirst(a)}Event(id));
  }`).join('\n')}
}
`;

const concrete = (a: string) => {
  const cls = `${pascal}${ucFirst(a)}UseCase`;
  return `${jdoc([
    biling(`${cls} — ${a} via the ${pascal} lifecycle base.`,
      `${cls} — ${a} vía la base de lifecycle de ${pascal}.`),
  ])}
import { Injectable, Inject } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { ${token} } from '${portRel}';
import type { ${pascal}RepositoryPort } from '${portRel}';
import { ${pascal}LifecycleUseCase } from './${snake}.lifecycle.use-case';

@Injectable()
export class ${cls} extends ${pascal}LifecycleUseCase {
  constructor(
    @Inject(${token})
    repo: ${pascal}RepositoryPort,
    eventEmitter: EventEmitter2,
  ) {
    super(repo, eventEmitter);
  }

  async execute(id: string, actorId?: string | null, orgId?: string | null): Promise<void> {
    this.orgId = orgId ?? null;
    return this.${a}(id, actorId);
  }
}
`;
};

let ok = applyArtifact(action, path.join(lcDir, `${snake}.lifecycle.use-case.ts`), base);
for (const a of actions) {
  ok = applyArtifact(action, path.join(lcDir, `${snake}.${a}.use-case.ts`), concrete(a)) && ok;
}

console.log('Verify with check-lifecycle-set / check-use-case-spec');
finish(ok);

function ucFirst(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }