#!/usr/bin/env ts-node
/**
 * Builder: build-contracts (local how-to-create-contracts)
 * en: Deterministic builder. Constructs the domain contract set for an entity:
 *     - `domain/ports/<entity>.repository.port.ts`: IoC token + RepositoryPort interface
 *       (signatures only: findById/findAll/save/delete) + save-input contract.
 *     - `domain/contracts/inputs/<entity>.input.ts`: flat/anemic create/update input contracts.
 *     - `domain/contracts/outputs/<entity>.output.ts`: flat read-model output contracts.
 *     Token is emitted as direct Symbol() by default or as SSOT re-export with --ssot-token.
 *     Idempotent, non-destructive.
 * es: Builder determinista. Construye el set de contratos de dominio de una entidad: port de
 *     repositorio con token IoC e interfaz de firmas, inputs planos y outputs (read-models).
 * USAGE: ts-node build-contracts.ts --module-dir <abs> --entity <kebab>
 *        [--ssot-token <MODULE>_REPOSITORY]  [--ports-dir domain/ports]
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction, ucFirst } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const ssot = arg(process.argv.slice(2), 'ssot-token');
const portsDir = arg(process.argv.slice(2), 'ports-dir') ?? 'domain/ports';

if (!moduleDir || !entity) {
  console.error('USAGE: build-contracts.ts --module-dir <abs> --entity <kebab> [--ssot-token <TOKEN>] [--ports-dir <rel>]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const token = `${kebabToPascal(entity).toUpperCase()}_REPOSITORY`;

const tokenLines = ssot
  ? `export { ${ssot} } from '@/shared/contracts/ports/${snake}-repository.port';\n`
  : `export const ${token} = Symbol('${token}');\n`;

const portContent = `${jdoc([
  biling(`${pascal} repository port — contracts for ${pascal} persistence`,
    `Puerto del repositorio de ${pascal} — contratos de persistencia de ${pascal}`),
])}
import { ${pascal} } from '../entities/${snake}.entity';

${tokenLines}
/** ${biling(`Create/update input contract for ${pascal}`, `Contrato de entrada para crear/actualizar ${pascal}`)} */
export interface Save${pascal}Data {
  id: string;
}

/** ${biling(`Repository port — signatures only (no implementation)`, `Puerto del repositorio — solo firmas (sin implementación)`)} */
export interface ${pascal}RepositoryPort {
  /** ${biling('Find one by id, or null', 'Busca uno por id, o null')} */
  findById(id: string): Promise<${pascal} | null>;
  /** ${biling('Find all (paginated)', 'Busca todos (paginado)')} */
  findAll(params: { page: number; pageSize: number }): Promise<{ items: ${pascal}[]; total: number }>;
  /** ${biling('Save a new or updated entity', 'Persiste una entidad nueva o actualizada')} */
  save(entity: ${pascal}): Promise<${pascal}>;
  /** ${biling('Soft-delete by id', 'Borra lógicamente por id')} */
  delete(id: string): Promise<{ success: boolean }>;
}
`;

const inputsDir = path.join(moduleDir, 'domain', 'contracts', 'inputs');
const outputsDir = path.join(moduleDir, 'domain', 'contracts', 'outputs');

const inputsContent = `${jdoc([
  biling(`${pascal} input contracts — flat/anemic`, `Contratos de entrada de ${pascal} — planos/anémicos`),
])}
export interface Create${pascal}Input {
  userId: string;
}

export interface Update${pascal}Input {
  userId?: string;
}
`;

const outputsContent = `${jdoc([
  biling(`${pascal} output read-models — flat/anemic`, `Read-models de salida de ${pascal} — planos/anémicos`),
])}
export interface ${pascal}Output {
  id: string;
  userId: string;
  recordStatus: string;
  workflowStatus: string;
  createdAt: Date;
  updatedAt: Date;
}
`;

const files = [
  path.join(moduleDir, portsDir, `${snake}.repository.port.ts`),
  path.join(inputsDir, `${snake}.input.ts`),
  path.join(outputsDir, `${snake}.output.ts`),
];
let ok = true;
files.forEach((f, i) => {
  ok = applyArtifact(action, f, [portContent, inputsContent, outputsContent][i]) && ok;
});

console.log('Verify with check-port-token / check-inputs-file / check-outputs-separated / check-contracts-structure');
finish(ok);