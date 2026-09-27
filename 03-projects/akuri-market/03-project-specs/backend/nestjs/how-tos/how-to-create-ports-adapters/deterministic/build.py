#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-ports-adapters.

Creates the SINGLE module port token + interface and the in-memory (sandbox)
persistence adapter for a principal entity (master and, with --detail, its detail).

Port:   domain/ports/{master}.repository.port.ts
        - `{MASTER}_REPOSITORY` DI token (Symbol)
        - `{Master}RepositoryPort` interface with master methods +, with --detail,
          the `*Item` methods (rule master-detail-crud: detail is accessed through
          the master port, never a separate port)
Adapter: infrastructure/repositories/{master}.in-memory.repository.ts
        - `InMemory{Master}Repository implements {Master}RepositoryPort`
        - Map-based storage, throws the module's domain errors.
        - Calls the entity lifecycle methods (softDelete/archive/restore/suspend)
          so the record-status state machine is delegated to the domain.

Imports use the `@/modules/...` alias (resolved from the module-dir) for the port,
relative imports for the adapter (it sits inside the module). Idempotent: skips
files that already exist.

Usage:
    build.py --module-dir <abs> --entity <Name> [--detail <DetailName>]

Exit 0 on success / 1 on invalid conditions.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def t2s(name):
    return re.sub(r"-", "_", name.strip())


def camel(name):
    s = re.sub(r"[^0-9a-zA-Z]+", "", name)
    return s[0].lower() + s[1:] if s else ""


def alias_root(module_dir):
    m = re.search(r"(?:^|/)src/modules/(.+)$", module_dir.replace(os.sep, "/"))
    if not m:
        return None
    return "@/modules/" + re.sub(r"/+$", "", m.group(1))


def port_content(master, detail):
    p = t2p(master)
    snake = t2s(master)
    token = "%s_REPOSITORY" % snake.upper()
    rows = []
    rows.append("/** en: %s repository port | es: Puerto del repositorio de %s */" % (p, p))
    rows.append("import { %s } from '../entities/%s.entity';" % (p, snake))
    if detail:
        rows.append("import { %s } from '../entities/%s.entity';" % (t2p(detail), t2s(detail)))
    rows.append("")
    rows.append("export const %s = Symbol('%s');" % (token, token))
    rows.append("")
    rows.append("export interface %sRepositoryPort {" % p)
    rows.append("  // ── %s (master) CRUD ──" % p)
    rows.append("  save(entity: %s, userId?: string): Promise<%s>;" % (p, p))
    rows.append("  findById(id: string): Promise<%s | null>;" % p)
    rows.append("  findAll(): Promise<%s[]>;" % p)
    rows.append("  softDelete(id: string): Promise<void>;")
    rows.append("  archive(id: string): Promise<void>;")
    rows.append("  restore(id: string): Promise<void>;")
    rows.append("  suspend(id: string): Promise<void>;")
    rows.append("  purge(id: string): Promise<void>;")
    if detail:
        dp = t2p(detail)
        ds = t2s(detail)
        rows.append("")
        rows.append("  // ── %s (detail) CRUD — accessed through the master port ──" % dp)
        rows.append("  saveItem(item: %s, userId?: string): Promise<%s>;" % (dp, dp))
        rows.append("  findItemById(id: string): Promise<%s | null>;" % dp)
        rows.append("  findItemsBy%sId(%sId: string): Promise<%s[]>;" % (p, camel(master), dp))
        rows.append("  softDeleteItem(id: string): Promise<void>;")
        rows.append("  archiveItem(id: string): Promise<void>;")
        rows.append("  restoreItem(id: string): Promise<void>;")
        rows.append("  suspendItem(id: string): Promise<void>;")
        rows.append("  purgeItem(id: string): Promise<void>;")
    rows.append("}")
    return "\n".join(rows) + "\n"


def adapter_content(master, detail, module_alias):
    p = t2p(master)
    snake = t2s(master)
    dp = t2p(detail) if detail else None
    dsnake = t2s(detail) if detail else None
    dfield = ("%s" % dsnake) if detail else None  # snake field name for the detail map
    rows = []
    rows.append("/**")
    rows.append(" * en: %s in-memory repository (sandbox persistence adapter)." % p)
    rows.append(" * es: Repositorio de %s en memoria (adaptador de persistencia del sandbox)." % p)
    rows.append(" *")
    rows.append(" * Used by the sandbox where the operational DB is not available. Implements")
    rows.append(" * %sRepositoryPort." % p)
    rows.append(" */")
    rows.append("")
    if module_alias:
        rows.append("import { %sRepositoryPort, %s_REPOSITORY } from '%s/domain/ports/%s.repository.port';"
                    % (p, snake.upper(), module_alias, snake))
        rows.append("import { %s } from '%s/domain/entities/%s.entity';" % (p, module_alias, snake))
        if detail:
            rows.append("import { %s } from '%s/domain/entities/%s.entity';"
                        % (t2p(detail), module_alias, t2s(detail)))
        rows.append("import { %sNotFoundError%s } from '%s/domain/errors';"
                    % (p, (", " + t2p(detail) + "NotFoundError") if detail else "", module_alias))
    else:
        rows.append("import { %sRepositoryPort, %s_REPOSITORY } from '../../domain/ports/%s.repository.port';"
                    % (p, snake.upper(), snake))
        rows.append("import { %s } from '../../domain/entities/%s.entity';" % (p, snake))
        if detail:
            rows.append("import { %s } from '../../domain/entities/%s.entity';"
                        % (t2p(detail), t2s(detail)))
        rows.append("import { %sNotFoundError%s } from '../../domain/errors';"
                    % (p, (", " + t2p(detail) + "NotFoundError") if detail else ""))
    rows.append("import { Injectable } from '@nestjs/common';")
    rows.append("")
    rows.append("@Injectable()")
    rows.append("export class InMemory%sRepository implements %sRepositoryPort {" % (p, p))
    rows.append("  private items = new Map<string, %s>();" % p)
    if detail:
        rows.append("  private %s = new Map<string, %s>();" % (dfield, t2p(detail)))
    rows.append("")
    def op(method, cls, entity, is_item, field="id", value=None):
        pass
    rows.append("  // ── %s (master) ──" % p)
    rows.append("  async save(entity: %s, _userId?: string): Promise<%s> {" % (p, p))
    rows.append("    this.items.set(entity.id, entity);")
    rows.append("    return entity;")
    rows.append("  }")
    rows.append("")
    rows.append("  async findById(id: string): Promise<%s | null> {" % p)
    rows.append("    return this.items.get(id) ?? null;")
    rows.append("  }")
    rows.append("")
    rows.append("  async findAll(): Promise<%s[]> {" % p)
    rows.append("    return Array.from(this.items.values());")
    rows.append("  }")
    rows.append("")
    life = [("softDelete", "softDelete", p), ("archive", "archive", p),
            ("restore", "restore", p), ("suspend", "suspend", p)]
    for meth, dom_meth, cls in life:
        rows.append("  async %s(id: string): Promise<void> {" % meth)
        rows.append("    const found = this.items.get(id);")
        rows.append("    if (!found) throw new %sNotFoundError(id);" % cls)
        rows.append("    this.items.set(id, found.%s());" % dom_meth)
        rows.append("  }")
        rows.append("")
    rows.append("  async purge(id: string): Promise<void> {")
    rows.append("    if (!this.items.delete(id)) throw new %sNotFoundError(id);" % p)
    rows.append("  }")
    if detail:
        dp = t2p(detail)
        rows.append("")
        rows.append("  // ── %s (detail) ──" % dp)
        rows.append("  async saveItem(item: %s, _userId?: string): Promise<%s> {" % (dp, dp))
        rows.append("    this.%s.set(item.id, item);" % dfield)
        rows.append("    return item;")
        rows.append("  }")
        rows.append("")
        rows.append("  async findItemById(id: string): Promise<%s | null> {" % dp)
        rows.append("    return this.%s.get(id) ?? null;" % dfield)
        rows.append("  }")
        rows.append("")
        rows.append("  async findItemsBy%sId(%sId: string): Promise<%s[]> {" % (p, camel(master), dp))
        rows.append("    return Array.from(this.%s.values()).filter(i => i.%sId === %sId);"
                    % (dfield, camel(master), camel(master)))
        rows.append("  }")
        rows.append("")
        for meth, dom_meth in [("softDeleteItem", "softDelete"), ("archiveItem", "archive"),
                               ("restoreItem", "restore"), ("suspendItem", "suspend")]:
            rows.append("  async %s(id: string): Promise<void> {" % meth)
            rows.append("    const found = this.%s.get(id);" % dfield)
            rows.append("    if (!found) throw new %sNotFoundError(id);" % dp)
            rows.append("    this.%s.set(id, found.%s());" % (dfield, dom_meth))
            rows.append("  }")
            rows.append("")
        rows.append("  async purgeItem(id: string): Promise<void> {")
        rows.append("    if (!this.%s.delete(id)) throw new %sNotFoundError(id);"
                    % (dfield, dp))
        rows.append("  }")
    rows.append("}")
    return "\n".join(rows) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    args = ap.parse_args()

    md = os.path.abspath(args.module_dir)
    port_dir = os.path.join(md, "domain", "ports")
    repo_dir = os.path.join(md, "infrastructure", "repositories")
    os.makedirs(port_dir, exist_ok=True)
    os.makedirs(repo_dir, exist_ok=True)
    alias = alias_root(md)

    snake = t2s(args.entity)
    created = []
    port_file = os.path.join(port_dir, snake + ".repository.port.ts")
    if not os.path.exists(port_file):
        with open(port_file, "w") as f:
            f.write(port_content(args.entity, args.detail))
        created.append("domain/ports/%s.repository.port.ts" % snake)
    adapter_file = os.path.join(repo_dir, snake + ".in-memory.repository.ts")
    if not os.path.exists(adapter_file):
        with open(adapter_file, "w") as f:
            f.write(adapter_content(args.entity, args.detail, alias))
        created.append("infrastructure/repositories/%s.in-memory.repository.ts" % snake)

    if not created:
        print("PASS: ports/adapters already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: port + in-memory adapter created")
    return 0


if __name__ == "__main__":
    sys.exit(main())