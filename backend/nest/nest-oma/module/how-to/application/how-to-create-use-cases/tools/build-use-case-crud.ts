#!/usr/bin/env ts-node
/**
 * Builder: build-use-case-crud (local how-to-create-use-cases — core)
 * en: Deterministic builder. Constructs the core CRUD use-case set for an entity into
 *     `application/use-cases/core/<entity>/<entity>.<verb>.use-case.ts` (create, find-all,
 *     find-by-id, update, delete). Each class is @Injectable, injects the repository port
 *     via its IoC token, throws <Entity>NotFoundError, and pages find-all. MASTER-DETAIL:
 *     use --master <Master> so create validates the master exists first. Idempotent,, non-destructive.
 * es: Builder determinista. Construye el set CRUD de use-cases de una entidad en core/.
 *     Cada clase es @Injectable, inyecta el port del repositorio vía su token IoC,y pagina find-all.ll
 * USAGE: ts-node build-use-case-crud.ts --module-dir <abs> --entity <kebab> [--master <Master>]
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const master = arg(process.argv.slice(2), 'master');

if (!moduleDir || !entity) {
  console.error('USAGE: build-use-case-crud.ts --module-dir <abs> --entity <kebab> [--master <Master>]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const portRel = path.relative(
  path.join(moduleDir, 'application', 'use-cases', 'core', snake),
  path.join(moduleDir, 'domain', 'ports', `${snake}.repository.port`),
).replace(/\\/g, '/');
const entityRel = path.relative(
  path.join(moduleDir, 'application', 'use-cases', 'core', snake),
  path.join(moduleDir, 'domain', 'entities', `${snake}.entity`),
).replace(/\\/g, '/');
const token = `${kebabToPascal(entity).toUpperCase()}_REPOSITORY`;

const head = (verb: string) => jdoc([
  biling(`${pascal}${ucFirst(verb)}UseCase — ${verb} via the ${pascal} repository port.`,
    `${pascal}${ucFirst(verb)}UseCase — ${verb} vía el puerto del repositorio de ${pascal}.`),
]);

const verbs = ['create', 'find-all', 'find-by-id', 'update', 'delete'];

const impl: Record<string, string> = {
  create: master
    ? `  async execute(dto: ${pascal}CreateInput): Promise<${pascal}> {
    const masterId = (dto as any).${kebabToCamel(master)}Id ?? (dto as any).${kebabToCamel(master)}id;
    const masterExists = await this.repo.findById(masterId);
    if (!masterExists) {
      throw new ${pascal}NotFoundError(masterId);
    }
    const entity = ${pascal}.create({ ...(dto as any) } as any);
    return this.repo.save(entity);
  }`
    : `  async execute(dto: ${pascal}CreateInput): Promise<${pascal}> {
    const entity = ${pascal}.create({ ...(dto as any) } as any);
    return this.repo.save(entity);
  }`,
  'find-all': `  async execute(dto: { page?: number; pageSize?: number }): Promise<{ items: ${pascal}[]; total: number }> {
    return this.repo.findAll({ page: dto.page ?? 1, pageSize: dto.pageSize ?? 20 });
  }`,
  'find-by-id': `  async execute(id: string): Promise<${pascal}> {
    const entity = await this.repo.findById(id);
    if (!entity) {
      throw new ${pascal}NotFoundError(id);
    }
    return entity;
  }`,
  update: `  async execute(id: string, dto: ${pascal}UpdateInput): Promise<${pascal}> {
    const existing = await this.repo.findById(id);
    if (!existing) {
      throw new ${pascal}NotFoundError(id);
    }
    const updated = ${pascal}.reconstruct({ ...(existing as any), ...(dto as any) } as any);
    return this.repo.save(updated);
  }`,
  delete: `  async execute(id: string): Promise<{ success: boolean }> {
    await this.repo.delete(id);
    return { success: true };
  }`,
};

let ok = true;
for (const verb of verbs) {
  const suffix = verb.split('-').map(ucFirst).join('');
  const cls = `${pascal}${suffix}UseCase`;
  const content = `${head(verb)}
import { Injectable, Inject } from '@nestjs/common';
import { ${token} } from '${portRel}';
import type { ${pascal}RepositoryPort } from '${portRel}';
import { ${pascal} } from '${entityRel}';
import { ${pascal}NotFoundError } from '${path.relative(
    path.join(moduleDir, 'application', 'use-cases', 'core', snake),
    path.join(moduleDir, 'domain', 'errors', `${snake}.errors`),
).replace(/\\/g, '/')}';

export type ${pascal}CreateInput = {
  id?: string;
};

export type ${pascal}UpdateInput = Partial<${pascal}CreateInput>;

@Injectable()
export class ${cls} {
  constructor(
    @Inject(${token}) private readonly repo: ${pascal}RepositoryPort,
  ) {}

${impl[verb]}
}
`;
  const file = path.join(moduleDir, 'application', 'use-cases', 'core', snake, `${snake}.${verb}.use-case.ts`);
  ok = applyArtifact(action, file, content) && ok;
}

console.log('Verify with check-core-crud-set / check-core-only-crud / check-use-cases-paginated / check-use-case-spec');
finish(ok);

function ucFirst(s: string): string { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function kebabToCamel(s: string): string { return s.replace(/-([a-z])/g, (_, c) => c.toUpperCase()); }