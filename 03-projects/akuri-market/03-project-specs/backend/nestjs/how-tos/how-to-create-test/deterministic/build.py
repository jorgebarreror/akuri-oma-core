#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-test.

Creates unit-test scaffolding for BOTH use-case sets (core = CRUD, lifecycle = workflow)
with REAL asserts (behavior-gate), following the conforming reference (invoice):
mock the single module port only, instantiate the use-case with ONE argument, assert
the actual repo calls and returned values. MASTER-DETAIL via --detail: the detail core
set is create / find-by-id / find-by-{master} / update / delete (NO find-all per rule
master-detail-crud). Idempotent.

Usage:
    build.py --module-dir <abs> --entity <Name> [--detail <DetailName>]

Exit 0 on success / 1 on invalid conditions.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def t2s(name):
    return re.sub(r"-", "_", name.strip())


def uc_name(p, action):
    return p + "".join(w.capitalize() for w in action.replace("-", "_").split("_")) + "UseCase"


def repo_mock(master, detail_present):
    ms = t2s(master)
    m_token = "%s_REPOSITORY" % ms.upper()
    m_iface = "%sRepositoryPort" % t2p(master)
    lines = ["    repo = {",
             "      save: jest.fn(), findById: jest.fn(), findAll: jest.fn(),",
             "      softDelete: jest.fn(), archive: jest.fn(), restore: jest.fn(), suspend: jest.fn(), purge: jest.fn(),"]
    if detail_present:
        lines.append("      saveItem: jest.fn(), findItemById: jest.fn(), findItemsBy%sId: jest.fn()," % t2p(master))
        lines.append("      softDeleteItem: jest.fn(), archiveItem: jest.fn(), restoreItem: jest.fn(), suspendItem: jest.fn(), purgeItem: jest.fn(),")
    lines.append("    };")
    return m_token, m_iface, "\n".join(lines)


def body(action, name, master, is_item):
    p = t2p(name)
    mk = t2p(master)
    m_camel = camel(master)
    find_item = "findItemById" if is_item else "findById"
    save_if = "saveItem" if is_item else "save"
    delete_if = "softDeleteItem" if is_item else "softDelete"
    if action == "create":
        exec_args = "{ code: '%s-0001', %sId: 'm-1' }" % (p.upper(), m_camel) if is_item else "{ code: '%s-0001' }" % p.upper()
        lines = [
            "  it('should create and save a %s', async () => {\n" % p,
        ]
        if is_item:
            lines.append("    repo.findById.mockResolvedValue({ id: 'm-1', code: 'M-1' } as %s);\n" % mk)
        lines.append("    repo.%s.mockImplementation(async (e: %s) => e);\n" % (save_if, p))
        lines.append("    const result = await useCase.execute(%s);\n" % exec_args)
        lines.append("    expect(repo.%s).toHaveBeenCalledTimes(1);\n" % save_if)
        lines.append("    expect(result.code).toBe('%s-0001');\n" % p.upper())
        lines.append("  });\n")
        return "".join(lines)
    if action == "find-all":
        return (
            "  it('should return all %ss', async () => {\n"
            "    repo.findAll.mockResolvedValue([]);\n"
            "    const result = await useCase.execute();\n"
            "    expect(repo.findAll).toHaveBeenCalledTimes(1);\n"
            "    expect(result).toEqual([]);\n"
            "  });\n" % p.lower()
        )
    if action == "find-by-id":
        return (
            "  it('should return the entity when found', async () => {\n"
            "    repo.%s.mockResolvedValue({ id: 'x', code: '%s-1' } as %s);\n"
            "    const result = await useCase.execute('x');\n"
            "    expect(repo.%s).toHaveBeenCalledWith('x');\n"
            "    expect(result.id).toBe('x');\n"
            "  });\n"
            "  it('should throw when missing', async () => {\n"
            "    repo.%s.mockResolvedValue(null);\n"
            "    await expect(useCase.execute('miss')).rejects.toThrow('not found');\n"
            "  });\n" % (find_item, p, p, find_item, find_item)
        )
    if action.startswith("find-by-"):
        return (
            "  it('should list %ss of an existing master', async () => {\n"
            "    repo.findById.mockResolvedValue({ id: 'm-1', code: 'M-1' } as %s);\n"
            "    repo.findItemsBy%sId.mockResolvedValue([]);\n"
            "    const result = await useCase.execute('m-1');\n"
            "    expect(repo.findItemsBy%sId).toHaveBeenCalledWith('m-1');\n"
            "    expect(result).toEqual([]);\n"
            "  });\n" % (p.lower(), mk, mk, mk)
        )
    if action == "update":
        upd_args = "{ notes: 'n' }" if not is_item else "{ description: 'd', quantity: 2 }"
        create_call = "%s.create({ id: 'x', code: '%s-1' })" % (p, p.upper())
        if is_item:
            create_call = "%s.create({ id: 'x', code: '%s-1', %sId: 'm-1' })" % (p, p.upper(), m_camel)
        return (
            "  it('should update existing fields', async () => {\n"
            "    const existing = %s;\n"
            "    repo.%s.mockResolvedValue(existing);\n"
            "    repo.%s.mockImplementation(async (e: %s) => e);\n"
            "    const result = await useCase.execute('x', %s);\n"
            "    expect(repo.%s).toHaveBeenCalledTimes(1);\n"
            "    expect(result.code).toBe('%s-1');\n"
            "  });\n" % (create_call, find_item, save_if, p, upd_args, save_if, p.upper())
        )
    if action == "delete":
        return (
            "  it('should soft-delete', async () => {\n"
            "    repo.%s.mockResolvedValue({ id: 'x', code: '%s-1' } as %s);\n"
            "    repo.%s.mockResolvedValue(undefined);\n"
            "    const result = await useCase.execute('x');\n"
            "    expect(repo.%s).toHaveBeenCalledWith('x');\n"
            "    expect(result).toEqual({ success: true });\n"
            "  });\n" % (find_item, p, p, delete_if, delete_if)
        )
    # lifecycle op
    op = action_capital(action)
    op = op[0].lower() + op[1:] if op else op
    op += "Item" if is_item else ""
    return (
        "  it('should %s an existing %s', async () => {\n"
        "    repo.%s.mockResolvedValue(undefined);\n"
        "    const result = await useCase.%s('x');\n"
        "    expect(repo.%s).toHaveBeenCalledWith('x');\n"
        "    expect(result).toEqual({ success: true });\n"
        "  });\n" % (action, "item" if is_item else p.lower(), op, op, op)
    )


def action_capital(action):
    return "".join(w.capitalize() for w in action.replace("-", "_").split("_"))


def camel(name):
    s = re.sub(r"[^0-9a-zA-Z]+", "", name)
    return s[0].lower() + s[1:] if s else ""


def test_content(name, action, setname, master, is_item, alias, detail_present):
    p = t2p(name)
    snake = t2s(name)
    mp = t2p(master)
    uc = uc_name(p, action)
    root = alias if alias else "../../../../.."
    uc_path = "./%s.%s.use-case" % (snake, action)
    uc_import = "import { %s } from '%s';\n" % (uc, uc_path)
    port_import = ("import type { %sRepositoryPort } from '%s/domain/ports/%s.repository.port';\n"
                   % (mp, root, t2s(master)))
    ent_imports = ""
    if setname == "core":
        ent_imports = "import { %s } from '%s/domain/entities/%s.entity';\n" % (p, root, snake)
        if is_item and action.startswith("find-by-"):
            ent_imports += "import { %s } from '%s/domain/entities/%s.entity';\n" % (mp, root, t2s(master))
    tok, iface, mock = repo_mock(master, detail_present)
    return (
        "/** en: %s %s use-case spec | es: spec de use-case %s de %s */\n" % (action, name, action, name)
        + uc_import
        + port_import
        + ent_imports
        + "\ndescribe('%s', () => {\n" % uc
        + "  let useCase: %s;\n" % uc
        + "  let repo: jest.Mocked<%sRepositoryPort>;\n\n" % mp
        + "  beforeEach(() => {\n"
        + "    jest.clearAllMocks();\n"
        + mock
        + "\n    useCase = new %s(repo);\n" % uc
        + "  });\n\n"
        + body(action, name, master, is_item)
        + "});\n"
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    args = ap.parse_args()

    md = os.path.abspath(args.module_dir)
    uc_root = os.path.join(md, "application", "use-cases")
    if not os.path.isdir(os.path.join(md, "application")):
        print("FAIL: module application dir not found: %s" % md)
        return 1
    alias = None
    m = re.search(r"(?:^|/)src/modules/(.+)$", md.replace(os.sep, "/"))
    if m:
        alias = "@/modules/" + re.sub(r"/+$", "", m.group(1))

    master = args.entity
    created = []
    crud_actions = ["create", "find-all", "find-by-id", "update", "delete"]
    wf_actions = ["soft-delete", "archive", "restore", "suspend", "purge"]
    for name, is_item in [(args.entity, False), (args.detail, True)]:
        if not name:
            continue
        snake = t2s(name)
        detail_crud = ["create", "find-by-id", "find-by-%s" % t2s(master), "update", "delete"]
        for setname, actions in [("core", crud_actions if not is_item else detail_crud), ("lifecycle", wf_actions)]:
            sub = os.path.join(uc_root, setname, snake)
            for action in actions:
                uc = os.path.join(sub, "%s.%s.use-case.ts" % (snake, action))
                if not os.path.isfile(uc):
                    print("WARN: use-case not found, skipping spec (co-location requires it): %s"
                          % os.path.relpath(uc, md))
                    continue
                fn = os.path.join(sub, "%s.%s.use-case.spec.ts" % (snake, action))
                if os.path.exists(fn):
                    continue
                with open(fn, "w") as f:
                    f.write(test_content(name, action, setname, master, is_item, alias, bool(args.detail)))
                created.append("use-cases/%s/%s/%s.%s.spec.ts" % (setname, snake, snake, action))
    if not created:
        print("PASS: tests already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: unit-test scaffolding created for both sets")
    return 0


if __name__ == "__main__":
    sys.exit(main())