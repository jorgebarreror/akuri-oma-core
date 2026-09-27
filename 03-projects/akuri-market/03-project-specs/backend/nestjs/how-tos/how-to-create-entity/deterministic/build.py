#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-entity.

Constructs `domain/entities/{entity}.entity.ts` as a PURE domain class (factory,
clone, dual-status, workflow-transition skeleton, lifecycle). Idempotent and
non-destructive: refuses to overwrite an existing entity file. MASTER-DETAIL:
use --detail to also create a detail entity with a foreign-key to its master.

Usage:
    build.py --module-dir <abs> --entity <Name> [--detail <DetailName>] [--detail-fk <masterField>]
             [--status-record <independent|inherited>] [--status-workflow <independent|inherited>]

status-ownership applies to the DETAIL entity only (master always keeps both axes); per rule
master-detail-crud, an `inherited` axis emits NO own methods for that axis (it mirrors the master).

Exit 0 on success / 1 on an invalid or missing condition of entry.
"""
import argparse, os, re, sys


def kebab_to_pascal(name):
    if not name:
        return ""
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def kebab_to_snake(name):
    return re.sub(r"-", "_", name.strip())


def enum_name(entity_pascal, suffix="WorkflowStatus"):
    return entity_pascal + suffix


def entity_relpath(file_root, entityfile):
    return os.path.relpath(entityfile, file_root).replace(os.sep, "/").replace(".ts", "")


def engine_module_path(file_root, entityfile):
    rel = entity_relpath(file_root, entityfile)
    # relative path like domain/entities/<entity>.entity -> import path without extension
    return rel


def entity_content(name, is_detail, fk_field, fk_type, status_record="independent", status_workflow="independent"):
    pascal = kebab_to_pascal(name)
    ws_enum = enum_name(pascal)
    file_name = kebab_to_snake(name) + ".entity"
    ts_lines = []
    ts_lines.append("/**")
    ts_lines.append(" * en: %s domain entity | es: Entidad de dominio %s" % (pascal, pascal))
    ts_lines.append(" *")
    ts_lines.append(" * Dual-status (Akuri-OMA):")
    ts_lines.append(" *   - `_recordStatus` (RecordStatus) = structural lifecycle")
    ts_lines.append(" *   - `_workflowStatus` (%s) = business process state" % ws_enum)
    if is_detail:
        ts_lines.append(" *   status-ownership: record=%s workflow=%s (master-detail-crud)"
                        % (status_record, status_workflow))
        if status_record == "inherited" or status_workflow == "inherited":
            inherited_axes = []
            if status_record == "inherited":
                inherited_axes.append("lifecycle")
            if status_workflow == "inherited":
                inherited_axes.append("workflow-transition")
            ts_lines.append(" *   inherited axes mirror the master; no own %s methods emitted."
                            % ("+".join(inherited_axes)))
    ts_lines.append(" *")
    ts_lines.append(" * DB correspondence: table `%s` (Data Connect camelCase -> column snake_case)." % kebab_to_snake(name))
    ts_lines.append(" */")
    ts_lines.append("import { RecordStatus } from '@/shared/contracts/enums/record-status.enum';")
    ts_lines.append("import { %s } from '../enums/%s.enum';" % (ws_enum, kebab_to_snake(name) + ".workflow-status"))
    ts_lines.append("import { randomUUID } from 'crypto';")
    ts_lines.append("")
    ts_lines.append("export class %s {" % pascal)
    ts_lines.append("  private readonly _workflowStatus: %s;" % ws_enum)
    ts_lines.append("  private readonly _recordStatus: RecordStatus;")
    ts_lines.append("")
    ts_lines.append("  constructor(")
    ts_lines.append("    public readonly id: string,")
    if is_detail and fk_field:
        ts_lines.append("    public readonly %s: %s," % (fk_field, fk_type))
    ts_lines.append("    public readonly code: string,")
    if is_detail:
        ts_lines.append("    public readonly description?: string,")
        ts_lines.append("    public readonly quantity?: number,")
    else:
        ts_lines.append("    public readonly notes?: string,")
    ts_lines.append("    workflowStatus: %s = %s.DRAFT," % (ws_enum, ws_enum))
    ts_lines.append("    recordStatus: RecordStatus = RecordStatus.ACTIVE,")
    ts_lines.append("    public readonly createdAt: Date = new Date(),")
    ts_lines.append("    public readonly updatedAt: Date = new Date(),")
    ts_lines.append("  ) {")
    ts_lines.append("    this._workflowStatus = workflowStatus;")
    ts_lines.append("    this._recordStatus = recordStatus;")
    ts_lines.append("  }")
    ts_lines.append("")
    ts_lines.append("  get recordStatus(): RecordStatus { return this._recordStatus; }")
    ts_lines.append("  get workflowStatus(): %s { return this._workflowStatus; }" % ws_enum)
    ts_lines.append("")
    ts_lines.append("  // ── Factory ─────────────────────────────────────────────")
    ts_lines.append("  static create(props: {")
    ts_lines.append("    id?: string;")
    if is_detail and fk_field:
        ts_lines.append("    %s: %s;" % (fk_field, fk_type))
    ts_lines.append("    code: string;")
    if is_detail:
        ts_lines.append("    description?: string;")
        ts_lines.append("    quantity?: number;")
    else:
        ts_lines.append("    notes?: string;")
    ts_lines.append("  }): %s {" % pascal)
    ts_lines.append("    return new %s(" % pascal)
    ts_lines.append("      props.id || randomUUID(),")
    if is_detail and fk_field:
        ts_lines.append("      props.%s," % fk_field)
    ts_lines.append("      props.code,")
    if is_detail:
        ts_lines.append("      props.description,")
        ts_lines.append("      props.quantity,")
    else:
        ts_lines.append("      props.notes,")
    ts_lines.append("      %s.DRAFT," % ws_enum)
    ts_lines.append("      RecordStatus.ACTIVE,")
    ts_lines.append("    );")
    ts_lines.append("  }")
    ts_lines.append("")
    ts_lines.append("  // ── Clone helper (private) ─────────────────────────────")
    ts_lines.append("  private clone(overrides: Partial<{")
    ts_lines.append("    code: string;")
    if is_detail:
        ts_lines.append("    description?: string;")
        ts_lines.append("    quantity?: number;")
    else:
        ts_lines.append("    notes?: string;")
    ts_lines.append("    workflowStatus: %s;" % ws_enum)
    ts_lines.append("    recordStatus: RecordStatus;")
    ts_lines.append("    updatedAt: Date;")
    ts_lines.append("  }>): %s {" % pascal)
    ts_lines.append("    return new %s(" % pascal)
    ts_lines.append("      this.id,")
    if is_detail and fk_field:
        ts_lines.append("      this.%s," % fk_field)
    ts_lines.append("      overrides.code ?? this.code,")
    if is_detail:
        ts_lines.append("      overrides.description !== undefined ? overrides.description : this.description,")
        ts_lines.append("      overrides.quantity !== undefined ? overrides.quantity : this.quantity,")
    else:
        ts_lines.append("      overrides.notes !== undefined ? overrides.notes : this.notes,")
    ts_lines.append("      overrides.workflowStatus ?? this._workflowStatus,")
    ts_lines.append("      overrides.recordStatus ?? this._recordStatus,")
    ts_lines.append("      this.createdAt,")
    ts_lines.append("      overrides.updatedAt ?? new Date(),")
    ts_lines.append("    );")
    ts_lines.append("  }")
    ts_lines.append("")
    ts_lines.append("  // ── Public update helper (used by the update use-case) ──")
    ts_lines.append("  with(updates: {")
    ts_lines.append("    code?: string;")
    if is_detail:
        ts_lines.append("    description?: string;")
        ts_lines.append("    quantity?: number;")
    else:
        ts_lines.append("    notes?: string;")
    ts_lines.append("  }): %s {" % pascal)
    targs = "this.id,"
    if is_detail and fk_field:
        targs += " this.%s," % fk_field
    targs += " updates.code ?? this.code,"
    if is_detail:
        targs += " updates.description !== undefined ? updates.description : this.description,"
        targs += " updates.quantity !== undefined ? updates.quantity : this.quantity,"
    else:
        targs += " updates.notes !== undefined ? updates.notes : this.notes,"
    targs += " this._workflowStatus, this._recordStatus, this.createdAt, new Date(),"
    ts_lines.append("    return new %s(%s);" % (pascal, targs))
    ts_lines.append("  }")
    ts_lines.append("")
    ts_lines.append("  // ── Workflow transitions ────────────────────────────────")
    if is_detail and status_workflow == "inherited":
        ts_lines.append("  // inherited: mirrors the master's workflow; no own transitions (master-detail-crud)")
    else:
        ts_lines.append("  // en: business-state machine (extend per feature) | es: máquina de estados de negocio (extender por feature)")
        ts_lines.append("  canStartProgress(): boolean { return this._workflowStatus === %s.DRAFT; }" % ws_enum)
        ts_lines.append("  startProgress(): %s { return this.clone({ workflowStatus: %s.IN_PROGRESS }); }" % (pascal, ws_enum))
    ts_lines.append("")
    ts_lines.append("  // ── Lifecycle (RecordStatus) ─────────────────────────────")
    if is_detail and status_record == "inherited":
        ts_lines.append("  // inherited: mirrors the master's recordStatus; no own lifecycle (master-detail-crud)")
    else:
        ts_lines.append("  softDelete(): %s { return this.clone({ recordStatus: RecordStatus.DELETED }); }" % pascal)
        ts_lines.append("  archive(): %s { return this.clone({ recordStatus: RecordStatus.ARCHIVED }); }" % pascal)
        ts_lines.append("  restore(): %s { return this.clone({ recordStatus: RecordStatus.ACTIVE }); }" % pascal)
        ts_lines.append("  suspend(): %s { return this.clone({ recordStatus: RecordStatus.INACTIVE }); }" % pascal)
        ts_lines.append("  purge(): void { /* removed from storage by the repository */ }")
    ts_lines.append("}")
    return "\n".join(ts_lines) + "\n"


def main():
    ap = argparse.ArgumentParser(description="Deterministic OMA entity builder")
    ap.add_argument("--module-dir", required=True, help="abs path of the module folder")
    ap.add_argument("--entity", required=True, help="entity name (kebab or Pascal) e.g. invoice")
    ap.add_argument("--detail", help="optional detail entity name for MASTER-DETAIL")
    ap.add_argument("--detail-fk", help="foreign-key field name on the detail pointing to the master (e.g. invoiceId)")
    ap.add_argument("--status-record", default="independent", choices=["independent", "inherited"],
                    help="detail recordStatus ownership (master-detail only)")
    ap.add_argument("--status-workflow", default="independent", choices=["independent", "inherited"],
                    help="detail workflowStatus ownership (master-detail only)")
    args = ap.parse_args()

    module_dir = os.path.abspath(args.module_dir)
    entities_dir = os.path.join(module_dir, "domain", "entities")
    enums_dir = os.path.join(module_dir, "domain", "enums")
    if not os.path.isdir(entities_dir):
        print("FAIL: module entities dir not found: %s" % entities_dir)
        return 1

    names = [(args.entity, False, None, None)]
    if args.detail:
        names.append((args.detail, True, args.detail_fk, "string"))

    created = []
    for name, is_detail, fk, fkty in names:
        if not name:
            print("FAIL: entity name missing")
            return 1
        pascal = kebab_to_pascal(name)
        file_rel = "domain/entities/%s.entity.ts" % kebab_to_snake(name)
        entity_file = os.path.join(entities_dir, kebab_to_snake(name) + ".entity.ts")
        if os.path.exists(entity_file):
            print("already exists (idempotent), skipped: %s" % file_rel)
            continue
        os.makedirs(os.path.dirname(entity_file), exist_ok=True)
        status_record = args.status_record if is_detail else "independent"
        status_workflow = args.status_workflow if is_detail else "independent"
        content = entity_content(name, is_detail, fk, fkty, status_record, status_workflow)
        with open(entity_file, "w") as f:
            f.write(content)
        created.append(file_rel)
        # workflow-status enum (idempotent, skeleton)
        ename = enum_name(pascal)
        enum_file = os.path.join(enums_dir, kebab_to_snake(name) + ".workflow-status.enum.ts")
        if not os.path.exists(enum_file) and isfile_path(enum_file):
            pass
        if not os.path.exists(enum_file):
            os.makedirs(enums_dir, exist_ok=True)
            enum_ts = (
                "/** en: %s workflow status | es: estado de workflow de %s */\n" % (pascal, pascal)
                + "export enum %s {\n  DRAFT = 'DRAFT',\n  IN_PROGRESS = 'IN_PROGRESS',\n  COMPLETED = 'COMPLETED',\n  CANCELLED = 'CANCELLED',\n}\n" % ename)
            with open(enum_file, "w") as f:
                f.write(enum_ts)
            created.append("domain/enums/%s.workflow-status.enum.ts" % kebab_to_snake(name))
        else:
            created.append("enum already present")

    if not created:
        print("PASS: entities already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: entity(ies) created")
    return 0


def isfile_path(p):
    return os.path.isfile(p)


if __name__ == "__main__":
    sys.exit(main())