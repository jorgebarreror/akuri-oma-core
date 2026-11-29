#!/usr/bin/env ts-node
/**
 * Builder: build-repository-adapter (local how-to-create-ports-adapters)
 * en: Deterministic builder. Constructs `infrastructure/repositories/<entity>.dc.repository.ts`
 *     — an @Injectable adapter implementing the <Entity>RepositoryPort over DataConnect
 *     (findById/findAll/save/delete), converting DC rows to entities via reconstruct() and
 *     entities to rows. Idempotent, non-destructive. Verified by check-repository-adapters
 *     (every domain port has an adapter) and check-repository-spec (has unit test).
 * es: Builder determinista. Construye el adaptador de repositorio @Injectable que implementa
 *     el port sobre DataConnect, convirtiendo filas DC ↔ entidades vía reconstruct().
 * USAGE: ts-node build-repository-adapter.ts --module-dir <abs> --entity <kebab>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');

if (!moduleDir || !entity) {
  console.error('USAGE: build-repository-adapter.ts --module-dir <abs> --entity <kebab>');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const repoDir = path.join(moduleDir, 'infrastructure/repositories');
const rel = (p: string) => path.relative(repoDir, p).replace(/\\/g, '/');
const portRel = rel(path.join(moduleDir, 'domain/contracts/ports-repository', `${snake}.repository.port`));
const entityRel = rel(path.join(moduleDir, 'domain/entities', `${snake}.entity`));
const token = `${kebabToPascal(entity).toUpperCase()}_REPOSITORY`;

const content = `${jdoc([
  biling(`${pascal} DataConnect Repository — adapter implementing the ${pascal}RepositoryPort.`,
    `Repositorio DataConnect de ${pascal} — adaptador que implementa el ${pascal}RepositoryPort.`),
  biling('A3-faithful: rows are reconstructed via <Pascal>.reconstruct and saved as DC rows.',
    'Fiel a A3: las filas se reconstruyen vía <Pascal>.reconstruct y se persisten como filas DC.'),
])}
import { Injectable } from '@nestjs/common';
import { DataConnectService } from '@/core/utility/infrastructure/persistence/dataconnect';
import { ${pascal}RepositoryPort } from '${portRel}';
import { ${pascal} } from '${entityRel}';

@Injectable()
export class ${pascal}DcRepository implements ${pascal}RepositoryPort {
  constructor(private readonly dc: DataConnectService) {}

  async findById(id: string): Promise<${pascal} | null> {
    const vars = { id };
    const result = await this.dc.executeQuery('Find${pascal}ById', vars);
    const row = result?.data?.find${pascal}ById;
    if (!row) return null;
    return this.toEntity(row);
  }

  async findAll(params: { page: number; pageSize: number }): Promise<{ items: ${pascal}[]; total: number }> {
    const result = await this.dc.executeQuery('List${pascal}s', { ...params });
    const rows = result?.data?.list${pascal}s ?? [];
    return { items: rows.map((r: unknown) => this.toEntity(r)), total: rows.length };
  }

  async save(entity: ${pascal}): Promise<${pascal}> {
    const row = this.toRow(entity);
    await this.dc.executeMutation('Upsert${pascal}', row);
    return entity;
  }

  async delete(id: string): Promise<{ success: boolean }> {
    await this.dc.executeMutation('SoftDelete${pascal}', { id, recordStatus: 'DELETED' });
    return { success: true };
  }

  private toEntity(row: unknown): ${pascal} {
    const r = row as Record<string, any>;
    return ${pascal}.reconstruct({
      ...r,
      createdAt: new Date(r.createdAt),
      updatedAt: new Date(r.updatedAt),
      deletedAt: r.deletedAt ? new Date(r.deletedAt) : null,
    } as any);
  }

  private toRow(entity: ${pascal}): Record<string, unknown> {
    return {
      id: entity.id,
      recordStatus: entity.recordStatus,
      workflowStatus: entity.workflowStatus,
      createdBy: entity.createdBy,
      updatedBy: entity.updatedBy,
      updatedAt: entity.updatedAt.toISOString(),
      ...(entity as any),
    };
  }
}
`;

const file = path.join(repoDir, `${snake}.dc.repository.ts`);
const ok = applyArtifact(action, file, content);
console.log('Verify with check-repository-adapters / check-repository-spec');
finish(ok);