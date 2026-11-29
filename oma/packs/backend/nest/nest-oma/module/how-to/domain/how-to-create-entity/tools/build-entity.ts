#!/usr/bin/env ts-node
/**
 * Builder: build-entity (local how-to-create-entity)
 * en: Deterministic builder. Constructs `domain/entities/<entity>.entity.ts` as a PURE
 *     domain class: canonical field order (id → dual-status → audit prefix → business fields),
 *     immutable clone(overrides), dual-status getters, softDelete/archive/restore/suspend
 *     transitions, static create() and static reconstruct(). Idempotent, non-destructive.
 *     With --extends-base flag, generates entity extending BaseDualStatusEntity (lifecycle
 *     methods and getters inherited; entity implements withOverrides() instead of clone()).
 * es: Builder determinista. Construye `domain/entities/<entity>.entity.ts` como clase de dominio
 *     pura. Con --extends-base, genera entidad que extiende BaseDualStatusEntity.
 * USAGE: ts-node build-entity.ts --module-dir <abs> --entity <kebab> --fields n:t[,n:t] [--detail]
 *        [--extends-base] [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import {
  applyArtifact, arg, biling, fieldDecl, fieldType, finish, hasFlag, ind, jdoc, kebabToPascal, kebabToSnake, toolAction, FieldDef,
} from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const fieldsArg = arg(process.argv.slice(2), 'fields');
const asDetail = hasFlag(process.argv.slice(2), 'detail');
const extendsBase = hasFlag(process.argv.slice(2), 'extends-base');

if (!moduleDir || !entity || !fieldsArg) {
  console.error('USAGE: build-entity.ts --module-dir <abs> --entity <kebab> --fields n:t[,n:t] [--detail] [--extends-base]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const wsEnum = `${pascal}WorkflowStatus`;
const fields: FieldDef[] = fieldsArg.split(',').map(f => {
  const [name, type] = f.trim().split(':');
  if (!name || !type) throw new Error(`bad field spec '${f}' — expected name:type`);
  return { name, type, optional: type.endsWith('|null') };
});

const head = jdoc([
  biling(`${pascal} domain entity`, `Entidad de dominio: ${pascal}`),
  '',
  'Audit:',
  `- Entity type: ${asDetail ? 'MASTER-DETAIL (detail)' : 'SIMPLE'} — PASS`,
  '- Single class per file: PASS.',
  extendsBase
    ? '- Base-class pattern: PASS — extends BaseDualStatusEntity, lifecycle methods inherited, withOverrides() implemented.'
    : '- Canonical entity pattern: PASS — id, dual-status (_recordStatus + _workflowStatus typed),',
  extendsBase ? '' : '  audit fields, canonical positional order, immutable-transition JSDoc, SYSTEM_ACTOR co-located.',
  '- Static reconstruction factory: PASS (static reconstruct).',
].filter(Boolean));

const overrides: string[] = [
  'recordStatus?: RecordStatus;',
  'workflowStatus?: ' + wsEnum + ';',
  'deletedBy?: string | null;',
  'deletedAt?: Date | null;',
  'updatedBy?: string;',
  'updatedAt?: Date;',
  ...fields.map(f => `${f.name}?: ${f.type}${f.optional ? ' | undefined' : ''};`),
];

const cloneArgs: string[] = [
  'this.id,',
  'overrides.recordStatus ?? this._recordStatus,',
  'overrides.workflowStatus ?? this._workflowStatus,',
  'this.createdAt,',
  'overrides.updatedAt ?? this.updatedAt,',
  'this.createdBy,',
  'overrides.updatedBy ?? this.updatedBy,',
  'overrides.deletedBy !== undefined ? overrides.deletedBy : this.deletedBy,',
  'overrides.deletedAt !== undefined ? overrides.deletedAt : this.deletedAt,',
  ...fields.map(f => `overrides.${f.name} ?? this.${f.name},`),
];

const transitions: string = [
  ['softDelete', 'RecordStatus.DELETED', 'Soft-delete preserves the audit trail (never physical)', 'Soft-delete preserva el trail (nunca físico)'],
  ['archive', 'RecordStatus.ARCHIVED', 'Archive retains for audit', 'Archiva conservando para auditoría'],
  ['restore', 'RecordStatus.ACTIVE', 'Restore brings an archived/deleted record back', 'Restaura un registro archivado/eliminado'],
  ['suspend', 'RecordStatus.INACTIVE', 'Suspend disables a record', 'Suspende un registro'],
].map(([m, st, en, es]) => `
  /** ${en} | ${es} */
  ${m}(updatedBy: string = SYSTEM_ACTOR): ${pascal} {
    return this.clone({ recordStatus: ${st}, updatedBy, updatedAt: new Date() });
  }`).join('\n');

const createInput = `    workflowStatus: ${wsEnum};\n` + fields.map(f => ind(`    ${f.name}: ${f.type}${f.optional ? ' | undefined' : ''};`, 0)).join('\n');
const createArgs = fields.map(f => `      input.${f.name},`).join('\n');

// ── Base-class pattern: extends BaseDualStatusEntity ──
const baseClassContent = extendsBase ? `${head}
import { RecordStatus } from '@/shared/contracts/enums/record-status.enum';
import { BaseDualStatusEntity, DualStatusAuditFields } from '@/core/shared/domain/entities/base-dual-status.entity';
import { ${wsEnum} } from '../enums/${snake}.workflow-status.enum';

/**
 * ${biling(`${pascal} domain entity`, `Entidad de dominio: ${pascal}`)}
 *
 * Extends BaseDualStatusEntity — lifecycle methods (softDelete, archive, restore, suspend)
 * and getters (recordStatus, workflowStatus) are inherited. Entity implements withOverrides()
 * and declares only business fields.
 */
export class ${pascal} extends BaseDualStatusEntity<${wsEnum}> {
  constructor(
    id: string,
    recordStatus: RecordStatus,
    workflowStatus: ${wsEnum},
    createdAt: Date,
    updatedAt: Date,
    createdBy: string,
    updatedBy: string,
    deletedBy: string | null,
    deletedAt: Date | null,
    // ── Business fields ──────────────────────────────────────────────
${ind(fields.map(fieldDecl).join(',\n'), 4)}
  ) {
    super(id, recordStatus, workflowStatus, createdAt, updatedAt, createdBy, updatedBy, deletedBy, deletedAt);
  }

  /** ${biling('Immutable transition — returns a NEW instance via constructor', 'Transición inmutable — devuelve NUEVA instancia vía constructor')} */
  protected withOverrides(overrides: Partial<DualStatusAuditFields>): this {
    return new ${pascal}(
      this.id,
      overrides.recordStatus ?? this.recordStatus,
      overrides.workflowStatus ?? this.workflowStatus,
      this.createdAt,
      overrides.updatedAt ?? this.updatedAt,
      this.createdBy,
      overrides.updatedBy ?? this.updatedBy,
      overrides.deletedBy !== undefined ? overrides.deletedBy : this.deletedBy,
      overrides.deletedAt !== undefined ? overrides.deletedAt : this.deletedAt,
${fields.map(f => `      overrides.${f.name} ?? this.${f.name},`).join('\n')}
    ) as this;
  }

  static create(input: {
    id?: string;
${createInput}
  }): ${pascal} {
    return new ${pascal}(
      input.id ?? '',
      RecordStatus.ACTIVE,
      input.workflowStatus,
      new Date(),
      new Date(),
      'system',
      'system',
      null,
      null,
${createArgs}
    );
  }

  static reconstruct(params: {
    id: string;
    recordStatus: RecordStatus;
    workflowStatus: ${wsEnum};
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy: string;
    deletedBy: string | null;
    deletedAt: Date | null;
${createInput.replace('    workflowStatus: ' + wsEnum + ';\n', '')}
  }): ${pascal} {
    return new ${pascal}(
      params.id,
      params.recordStatus,
      params.workflowStatus,
      params.createdAt,
      params.updatedAt,
      params.createdBy,
      params.updatedBy,
      params.deletedBy,
      params.deletedAt,
${createArgs.replace(/input\./g, 'params.')}
    );
  }
}
` : '';

// ── Standalone pattern (original) ──
const standaloneContent = !extendsBase ? `${head}
import { RecordStatus } from '@/shared/contracts/enums/record-status.enum';
import { ${wsEnum} } from '../enums/${snake}.workflow-status.enum';

/**
 * Reserved actor for system/bootstrap writes when no authenticated user exists.
 * ${biling('Reserved actor for system/bootstrap writes', 'Actor reservado para escrituras de sistema/bootstrapping')}
 */
const SYSTEM_ACTOR = 'system';

/**
 * ${biling(`${pascal} domain entity`, `Entidad de dominio: ${pascal}`)}
 *
 * Canonical field order (invariant, Akuri-OMA dual-status + audit-fields):
 *   id → recordStatus → workflowStatus → createdAt → updatedAt → createdBy →
 *   updatedBy → deletedBy → deletedAt → <business fields>
 * The first nine form the fixed AUDITABLE PREFIX; business fields are the tail.
 */
export class ${pascal} {
  constructor(
    public readonly id: string,

    // ── Dual status (invariant, immutable) ──────────────────────────
    private readonly _recordStatus: RecordStatus = RecordStatus.ACTIVE,
    private readonly _workflowStatus: ${wsEnum},

    // ── Audit fields (golden rule, invariant) ────────────────────────
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
    public readonly createdBy: string = SYSTEM_ACTOR,
    public readonly updatedBy: string = SYSTEM_ACTOR,
    public readonly deletedBy: string | null = null,
    public readonly deletedAt: Date | null = null,

    // ── Business fields ──────────────────────────────────────────────
${ind(fields.map(fieldDecl).join(',\n'), 4)}) {}

  /** ${biling('Immutable transition — returns a NEW instance', 'Transición inmutable — devuelve NUEVA instancia')} */
  private clone(overrides: {
${ind(overrides.join('\n'), 4)}
  }): ${pascal} {
    return new ${pascal}(
${ind(cloneArgs.join('\n'), 6)}
    );
  }

  /** ${biling('Structural record lifecycle', 'Ciclo de vida estructural del registro')} */
  get recordStatus(): RecordStatus {
    return this._recordStatus;
  }

  /** ${biling('Business workflow state', 'Estado de workflow de negocio')} */
  get workflowStatus(): ${wsEnum} {
    return this._workflowStatus;
  }

  /** ${biling('Immutable transition — returns a NEW instance', 'Transición inmutable — devuelve NUEVA instancia')} */
${ind(transitions.trim(), 2)}

  static create(input: {
${createInput}
  }): ${pascal} {
    return new ${pascal}(
      input.id,
      undefined,
      input.workflowStatus,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
${createArgs}
    );
  }

  static reconstruct(params: {
    id: string;
    recordStatus: RecordStatus;
    workflowStatus: ${wsEnum};
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy: string;
    deletedBy: string | null;
    deletedAt: Date | null;
${createInput.replace('    workflowStatus: ' + wsEnum + ';\n', '')}
  }): ${pascal} {
    return new ${pascal}(
      params.id,
      params.recordStatus,
      params.workflowStatus,
      params.createdAt,
      params.updatedAt,
      params.createdBy,
      params.updatedBy,
      params.deletedBy,
      params.deletedAt,
${createArgs.replace(/input\./g, 'params.')}
    );
  }
}
` : '';

const content = extendsBase ? baseClassContent : standaloneContent;

const file = path.join(moduleDir, 'domain', 'entities', `${snake}.entity.ts`);
const ok = applyArtifact(action, file, content);
if (ok) {
  const checkTools = extendsBase
    ? 'check-canonical-field-order / check-dual-status / check-entity-base-class / check-static-reconstruct / check-audit-block'
    : 'check-canonical-field-order / check-dual-status / check-static-reconstruct / check-audit-block';
  console.log(`Verify with ${checkTools}`);
}
finish(ok);