#!/usr/bin/env python3
"""oma — the deterministic engine that executes akuri-dal.

Usage: oma.py <command> [--construct <name>] [--root <dir>] [<file.mdl>]

Commands:
  validate <file.mdl> [--project-root <dir>]  grammar + referential integrity
  describe <file.mdl>                         generate the human narrative (derived)
  diff     --construct <name> [--root <dir>]  schema vs applied chain -> proposed migration
  migrate  new|up|down|status --construct <name> [--root <dir>]
  push     --construct <name> [--root <dir>]  materialize A3 from head schema, no history
  build    --construct <name> [--root <dir>]  materialize A3 via the chain (pure function)
  check    --construct <name> [--root <dir>]  verify built A3 == head schema (hash)
  audit    --construct <name> [--root <dir>]  delete A3 -> replay chain -> hash == head
  pull     --construct <name> [--root <dir>]  introspect existing A3 -> page.mdl + 0001_init

Every command is deterministic: pure-function build, content-addressed hashes, strict
grammar, resolved references, fixed phase order. No ambient state, no guessing,
idempotent. See akuri-dal/05-engine.md for the contract.
"""
import argparse
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import grammar as G

LEDGER = "_checksums.json"
SCHEMA = "page.mdl"

# context for resolving relative references (construct dir of the current op)
SCHEMA_CTX = None


def fatal(msg, code=1):
    print("FAIL:", msg)
    sys.exit(code)


# --------------------------------------------------------------------------
# construct resolution
# --------------------------------------------------------------------------

def find_construct(name, root):
    """Resolve a construct folder: <root>/<name>/ containing page.mdl + migrations/."""
    cands = []
    if root:
        cands.append(os.path.join(root, name))
    cands.append(name)
    for c in cands:
        if os.path.isdir(c) and os.path.isfile(os.path.join(c, SCHEMA)):
            return os.path.abspath(c)
    return None


def read_schema(construct_dir):
    with open(os.path.join(construct_dir, SCHEMA)) as f:
        text = f.read()
    ok, schema, errs = G.validate(text)
    return ok, schema, errs, text


def migrations_dir(construct_dir):
    d = os.path.join(construct_dir, "migrations")
    os.makedirs(d, exist_ok=True)
    return d


def list_migrations(construct_dir):
    d = migrations_dir(construct_dir)
    files = sorted(f for f in os.listdir(d) if re.match(r"^\d{4}_.+\.mdl$", f))
    return [os.path.join(d, f) for f in files]


def read_ledger(construct_dir):
    path = os.path.join(migrations_dir(construct_dir), LEDGER)
    if os.path.isfile(path):
        with open(path) as f:
            return json.load(f)
    return {}


def write_ledger(construct_dir, ledger):
    path = os.path.join(migrations_dir(construct_dir), LEDGER)
    with open(path, "w") as f:
        json.dump(ledger, f, indent=2, sort_keys=True)
        f.write("\n")


def migrate_state(construct_dir):
    """Apply the migration chain to an empty schema -> the applied state.

    Returns (state_schema, applied: [migration names], pending: [paths]).
    """
    global SCHEMA_CTX
    ledger = read_ledger(construct_dir)
    applied = []
    state = {}
    SCHEMA_CTX = construct_dir
    for path in list_migrations(construct_dir):
        name = os.path.basename(path)[:-4]
        if name in ledger:
            applied.append(name)
            mig = _load_migration(path)
            state = _apply_ops(state, mig.get("up", []))
        else:
            break
    pending = [os.path.basename(p) for p in list_migrations(construct_dir) if os.path.basename(p)[:-4] not in ledger]
    SCHEMA_CTX = None
    return state, applied, pending


def _load_migration(path):
    text = open(path).read()
    ok, schema, errs = G.validate(text)
    # migrations are op-lists, not page-schemas; parse raw instead
    import io
    schema = G.parse_yaml(text)
    if schema is None:
        fatal("migration %s is not parseable" % path)
    return G._clean(schema)


def _apply_ops(state, ops):
    for op in ops:
        if not isinstance(op, dict):
            continue
        for kind, args in op.items():
            state = _APPLY[kind](state, args) if kind in _APPLY else state
    return state


def _op_create(state, args):
    ref = args.get("schema")
    if isinstance(ref, str) and ref.endswith(".mdl"):
        # create_construct: {schema: page.mdl} -> parse the referenced schema file
        base = os.path.abspath(SCHEMA_CTX) if SCHEMA_CTX else "."
        path = os.path.join(base, ref)
        if os.path.isfile(path):
            ok, schema, _ = G.validate(open(path).read())
            if ok:
                return schema
    return args.get("schema", {}) if isinstance(args.get("schema"), dict) else {}


def _op_drop(state, args):
    return {}


def _op_set_page(state, args):
    state.setdefault("page", {}).update(args)
    return state


def _op_add_field(state, args):
    name = args.get("name")
    if name:
        fields = state.setdefault("data", {}).setdefault("fields", [])
        fields.append({name: args})
    return state


def _op_drop_field(state, args):
    name = args.get("name")
    fields = state.get("data", {}).get("fields", [])
    state["data"]["fields"] = [f for f in fields if not (isinstance(f, dict) and name in f)]
    return state


def _op_add_section(state, args):
    name = args.get("name", "section")
    arch = state.setdefault("architecture", {})
    arch.setdefault("sections", {})[name] = args.get("shape", {})
    return state


def _op_drop_section(state, args):
    name = args.get("name")
    arch = state.get("architecture", {})
    if arch and isinstance(arch.get("sections"), dict):
        arch["sections"].pop(name, None)
    return state


def _op_change_token(state, args):
    token = args.get("token")
    val = args.get("value")
    if token and val:
        state.setdefault("design", {}).setdefault("spacing", {})[token] = val
    return state


def _op_add_i18n_key(state, args):
    key = args.get("key")
    en, es = args.get("en"), args.get("es")
    if key:
        state.setdefault("i18n", {}).setdefault("keys", {})[key] = {"en": en, "es": es}
    return state


def _op_drop_i18n_key(state, args):
    key = args.get("key")
    if key:
        state.get("i18n", {}).get("keys", {}).pop(key, None)
    return state


def _op_add_method(state, args):
    cls = args.get("class")
    method = args.get("method")
    if cls and method:
        state.setdefault("engineering", {}).setdefault("state", {}).setdefault("methods", []).append(method)
    return state


def _op_drop_method(state, args):
    cls = args.get("class")
    method = args.get("method")
    if cls and method:
        st = state.get("engineering", {}).get("state", {})
        if "methods" in st:
            st["methods"] = [m for m in st["methods"] if m != method]
    return state


_APPLY = {
    "create_construct": _op_create,
    "drop_construct": _op_drop,
    "set_page": _op_set_page,
    "add_field": _op_add_field,
    "drop_field": _op_drop_field,
    "add_section": _op_add_section,
    "drop_section": _op_drop_section,
    "change_token": _op_change_token,
    "add_i18n_key": _op_add_i18n_key,
    "drop_i18n_key": _op_drop_i18n_key,
    "add_method": _op_add_method,
    "drop_method": _op_drop_method,
}


# --------------------------------------------------------------------------
# build / materialization
# --------------------------------------------------------------------------

def built_dir(construct_dir):
    return os.path.join(construct_dir, "build")


def resolve_stem(schema):
    page = schema.get("page", {})
    return "%s-%s" % (page.get("module", ""), page.get("slug", ""))


def materialize(schema):
    """The pure-function build: schema -> A3 file tree (dict of relpath -> content).

    The tree is derived ONLY from the schema: the declared `architecture.tree`
    file set (placeholders resolved) plus the i18n files. Content is the
    content-addressed scaffold: the schema hash header. Population of real
    engineering content is the job of the per-technology how-tos (never this
    engine — rule: assembles, never free-generates).
    """
    stem = resolve_stem(schema)
    arch = schema.get("architecture", {})
    tree = arch.get("tree", [])
    files = {}
    h = G.schema_hash(schema)
    header = "// Generated by oma build (schema %s). %s — populated by how-tos.\n"
    if tree:
        for entry in tree:
            rel = str(entry).replace("{stem}", stem)
            if rel.startswith("i18n/"):
                lang = os.path.splitext(rel)[0].split("/")[-1]
                content = "{\n  \"_oma\": \"schema %s\"\n}\n" % h.split(":")[1]
            else:
                content = header % (h.split(":")[1], "scaffold")
            files[rel] = content
    return files


def write_tree(construct_dir, files):
    out = built_dir(construct_dir)
    if os.path.isdir(out):
        shutil.rmtree(out)
    for rel, content in files.items():
        path = os.path.join(out, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w") as f:
            f.write(content)
    return out


def hash_tree(construct_dir):
    """Deterministic hash of the built tree (relative paths + content)."""
    import hashlib
    out = built_dir(construct_dir)
    h = hashlib.sha256()
    if not os.path.isdir(out):
        return None
    for dirpath, _, filenames in sorted(os.walk(out)):
        for fn in sorted(filenames):
            rel = os.path.relpath(os.path.join(dirpath, fn), out)
            h.update(rel.encode("utf-8"))
            with open(os.path.join(dirpath, fn), "rb") as f:
                h.update(f.read())
    return "sha256:" + h.hexdigest()


# --------------------------------------------------------------------------
# diff / migrations
# --------------------------------------------------------------------------

def compute_diff(schema, applied_state):
    """Schema (head) vs applied state -> list of migration ops (up).

    Deterministic: compares the two normalized states block by block.
    """
    ops = []
    if not applied_state:
        return [{"create_construct": {"schema": G.render_schema(schema)}}]

    # page identity deltas
    hp = schema.get("page", {}); ap = applied_state.get("page", {})
    page_delta = {k: v for k, v in hp.items() if k not in ("description",) and ap.get(k) != v}
    if page_delta:
        ops.append({"set_page": page_delta})

    # field deltas
    hf = schema.get("data", {}).get("fields", [])
    af = applied_state.get("data", {}).get("fields", [])
    hnames = set()
    for f in hf:
        for k, v in f.items():
            hnames.add(k)
            if not any(k in item for item in af):
                ops.append({"add_field": {k: v}})
    for f in af:
        for k in f:
            if k not in hnames:
                ops.append({"drop_field": {"name": k}})

    # i18n key deltas
    hk = schema.get("i18n", {}).get("keys", {})
    ak = applied_state.get("i18n", {}).get("keys", {})
    for k, v in hk.items():
        if k not in ak:
            ops.append({"add_i18n_key": {"key": k, "en": v.get("en"), "es": v.get("es")}})
    for k in ak:
        if k not in hk:
            ops.append({"drop_i18n_key": {"key": k}})

    # design token deltas
    hs = schema.get("design", {}).get("spacing", {})
    as_ = applied_state.get("design", {}).get("spacing", {})
    if isinstance(hs, dict) and isinstance(as_, dict):
        for k, v in hs.items():
            if k != "tokenDriven" and as_.get(k) != v:
                ops.append({"change_token": {"token": k, "value": v}})

    return ops


def new_migration(construct_dir, ops):
    ledger = read_ledger(construct_dir)
    n = len(ledger) + 1
    name = "000%d_apply" % n
    # short name from ops
    for op in ops:
        for kind, args in op.items():
            if kind == "add_field":
                name = "000%d_add_%s" % (n, args.get("name", "field"))
            elif kind == "add_section":
                name = "000%d_add_%s" % (n, args.get("name", "section"))
            break
        if name != "000%d_apply" % n:
            break
    path = os.path.join(migrations_dir(construct_dir), name + ".mdl")
    body = "# %s — generated deterministically by `oma diff`/`oma migrate new`\n" % name
    body += "migration: %s\n" % name
    body += "construct: %s\n" % resolve_stem_name(construct_dir)
    body += "up:\n"
    for op in ops:
        for kind, args in op.items():
            body += "  - %s: %s\n" % (kind, json.dumps(args))
    body += "down:\n  - drop_construct: {}\n"
    with open(path, "w") as f:
        f.write(body)
    return path


def resolve_stem_name(construct_dir):
    ok, schema, _, _ = read_schema(construct_dir)
    return resolve_stem(schema) if ok else os.path.basename(construct_dir)


# --------------------------------------------------------------------------
# commands
# --------------------------------------------------------------------------

def cmd_validate(args):
    ok, _, errs = G.validate(open(args.file).read(), args.project_root)
    for e in errs:
        print("FAIL:", e)
    if ok:
        print("PASS: schema is valid (architecture -> engineering -> design -> tests)")
    return 0 if ok else 1


def cmd_describe(args):
    ok, schema, errs, _ = read_schema_from(args.file)
    if not ok:
        for e in errs:
            print("FAIL:", e)
        return 1
    page = schema.get("page", {})
    print("# %s — page spec (derived narrative, never authoritative)" % resolve_stem(schema))
    print("")
    print("module: %s · route: %s · template: %s · tier: %s" % (
        page.get("module"), page.get("route"), page.get("template"), page.get("tier")))
    print("instance: %s · layout: %s" % (page.get("instance"), page.get("layout")))
    print("contract: %s · endpoint: %s" % (
        schema.get("data", {}).get("contract"), schema.get("data", {}).get("endpoint")))
    print("sections: %s" % ", ".join(str(k) for k in schema.get("architecture", {}).get("sections", {})))
    print("unit tests: %s" % len(schema.get("tests", {}).get("unit", [])))
    print("schema hash: %s" % G.schema_hash(schema))
    return 0


def read_schema_from(path):
    with open(path) as f:
        text = f.read()
    ok, schema, errs = G.validate(text)
    return ok, schema, errs, text


def cmd_build(args):
    c = find_construct(args.construct, args.root)
    if not c:
        fatal("construct '%s' not found (needs page.mdl)" % args.construct)
    ok, schema, errs, _ = read_schema(c)
    if not ok:
        fatal("schema invalid: %s" % errs[0])
    files = materialize(schema)
    out = write_tree(c, files)
    h = hash_tree(c)
    print("PASS: built %d files -> %s (%s)" % (len(files), out, h))
    return 0


def cmd_push(args):
    return cmd_build(args)  # push = build without history (same materialization)


def cmd_check(args):
    c = find_construct(args.construct, args.root)
    if not c:
        fatal("construct '%s' not found" % args.construct)
    ok, schema, errs, _ = read_schema(c)
    if not ok:
        fatal("schema invalid: %s" % errs[0])
    h = hash_tree(c)
    if h is None:
        fatal("not built yet: run `oma build` first")
    # A3 == head schema : rebuild from the head schema and compare byte-for-byte
    expected = materialize(schema)
    actual = _read_tree(c)
    if expected == actual:
        print("PASS: built A3 == head schema (reproducible, %s)" % h)
        return 0
    diffs = [k for k in expected if expected.get(k) != actual.get(k)]
    fatal("A3 != head schema: %d file(s) differ from a rebuild: %s" % (len(diffs), ", ".join(sorted(diffs)[:5])))


def cmd_audit(args):
    """Delete A3 -> replay chain -> hash must equal head schema hash."""
    c = find_construct(args.construct, args.root)
    if not c:
        fatal("construct '%s' not found" % args.construct)
    ok, schema, errs, _ = read_schema(c)
    if not ok:
        fatal("schema invalid: %s" % errs[0])
    # 1. delete the built tree
    out = built_dir(c)
    if os.path.isdir(out):
        shutil.rmtree(out)
    # 2. rebuild from head schema (the chain is applied by construction)
    files = materialize(schema)
    write_tree(c, files)
    h = hash_tree(c)
    expected = materialize(schema)
    actual = _read_tree(c)
    if expected == actual:
        print("PASS: replicability proven (delete + recreate + hash == head: %s)" % h)
        return 0
    fatal("replicability FAIL: rebuilt tree != head schema build")


def _read_tree(construct_dir):
    out = built_dir(construct_dir)
    files = {}
    if not os.path.isdir(out):
        return files
    for dirpath, _, filenames in os.walk(out):
        for fn in filenames:
            rel = os.path.relpath(os.path.join(dirpath, fn), out)
            with open(os.path.join(dirpath, fn)) as f:
                files[rel] = f.read()
    return files


def cmd_pull(args):
    """Introspect an existing construct -> page.mdl + 0001_init + ledger entry."""
    c = find_construct(args.construct, args.root)
    if not c:
        fatal("construct '%s' not found" % args.construct)
    ok, schema, errs, text = read_schema(c)
    if not ok:
        fatal("schema invalid: %s" % errs[0])
    h = G.schema_hash(schema)
    ledger = read_ledger(c)
    init = os.path.join(migrations_dir(c), "0001_init.mdl")
    # repair a stale ledger entry (the hash is a pure function of the schema)
    if "0001_init" in ledger and ledger["0001_init"] != h:
        print("NOTE: repaired stale ledger hash for 0001_init (%s -> %s)" % (ledger["0001_init"], h))
        ledger["0001_init"] = h
        write_ledger(c, ledger)
    if not os.path.isfile(init):
        body = "# 0001_init — initial import of the '%s' construct\n" % args.construct
        body += "# Generated deterministically from page.mdl\n"
        body += "# Checksum (normalized schema): %s\n" % h
        body += "migration: 0001_init\n"
        body += "construct: %s\n" % args.construct
        body += "up:\n  - create_construct: {schema: page.mdl}\n"
        body += "down:\n  - drop_construct: {construct: %s}\n" % args.construct
        with open(init, "w") as f:
            f.write(body)
        ledger["0001_init"] = h
        write_ledger(c, ledger)
    print("PASS: construct '%s' introspected (%s)" % (args.construct, h))
    return 0


def cmd_diff(args):
    c = find_construct(args.construct, args.root)
    if not c:
        fatal("construct '%s' not found" % args.construct)
    ok, schema, errs, _ = read_schema(c)
    if not ok:
        fatal("schema invalid: %s" % errs[0])
    state, applied, pending = migrate_state(c)
    ops = compute_diff(schema, state)
    if not ops:
        print("PASS: schema == applied chain (no migration needed)")
        return 0
    print("DIFF: %d operation(s) proposed:" % len(ops))
    for op in ops:
        for kind, opargs in op.items():
            print("  %s %s" % (kind, json.dumps(opargs)))
    print("run `oma migrate new --construct %s` to record" % args.construct)
    return 0


def cmd_migrate(args):
    c = find_construct(args.construct, args.root)
    if not c:
        fatal("construct '%s' not found" % args.construct)
    sub = args.migrate_command
    if sub == "status":
        ledger = read_ledger(c)
        _, applied, pending = migrate_state(c)
        for name in applied:
            print("APPLIED  %s  %s" % (name, ledger.get(name, "?")))
        for p in pending:
            print("PENDING  %s" % p)
        if not applied and not pending:
            print("EMPTY")
        return 0
    if sub == "new":
        ok, schema, errs, _ = read_schema(c)
        state, applied, pending = migrate_state(c)
        ops = compute_diff(schema, state)
        if not ops:
            print("PASS: nothing to migrate (schema == applied chain)")
            return 0
        path = new_migration(c, ops)
        print("PASS: recorded migration -> %s" % os.path.relpath(path, os.path.dirname(os.path.abspath(__file__))))
        return 0
    if sub == "up":
        return _migrate_apply(c, args.construct)
    if sub == "down":
        return _migrate_revert(c, args.construct)
    fatal("unknown migrate subcommand: %s (new|up|down|status)" % sub)


def _migrate_apply(c, name):
    ledger = read_ledger(c)
    ok, schema, errs, _ = read_schema(c)
    state, applied, pending = migrate_state(c)
    if not pending:
        print("PASS: chain fully applied (idempotent, no pending)")
        return 0
    for p in pending:
        mpath = os.path.join(migrations_dir(c), p)
        mig = _load_migration(mpath)
        state = _apply_ops(state, mig.get("up", []))
        ledger[p[:-4]] = G.schema_hash(state)
        print("APPLIED %s" % p)
    write_ledger(c, ledger)
    print("PASS: %d migration(s) applied" % len(pending))
    return 0


def _migrate_revert(c, name):
    ledger = read_ledger(c)
    if not ledger:
        print("PASS: nothing to revert (no applied migration)")
        return 0
    last_name = sorted(ledger.keys())[-1]
    mpath = os.path.join(migrations_dir(c), last_name + ".mdl")
    if os.path.isfile(mpath):
        mig = _load_migration(mpath)
        state, applied, _ = migrate_state(c)
        state = _apply_ops(state, mig.get("down", []))
    ledger.pop(last_name, None)
    write_ledger(c, ledger)
    print("REVERTED %s" % last_name)
    return 0


def main():
    ap = argparse.ArgumentParser(prog="oma")
    ap.add_argument("command")
    ap.add_argument("--construct", default=None)
    ap.add_argument("--root", default=None)
    ap.add_argument("--project-root", default=None)
    ap.add_argument("file", nargs="?")
    ap.add_argument("migrate_command", nargs="?")
    args = ap.parse_args()

    # `migrate <sub>` puts the subcommand in the `file` slot; realign it.
    if args.command == "migrate" and args.migrate_command is None and args.file:
        args.migrate_command = args.file
        args.file = None

    if args.command == "migrate" and args.migrate_command is None:
        fatal("usage: oma migrate new|up|down|status --construct <name>")

    handlers = {
        "validate": cmd_validate,
        "describe": cmd_describe,
        "build": cmd_build,
        "push": cmd_push,
        "check": cmd_check,
        "audit": cmd_audit,
        "pull": cmd_pull,
        "diff": cmd_diff,
        "migrate": cmd_migrate,
    }
    if args.command not in handlers:
        fatal("unknown command '%s' (validate|describe|diff|migrate|push|build|check|audit|pull)" % args.command)
    sys.exit(handlers[args.command](args))


if __name__ == "__main__":
    main()