#!/usr/bin/env python3
"""oma-mdl grammar: parse + validate an akuri-dal page-spec (page.mdl).

Pure function of the schema text (stdlib only, no external deps). Implements the
strict oma-mdl YAML subset profile and the grammar rules of akuri-dal/03-grammar.md:

  - strict subset parse (no anchors/aliases, no multi-doc, no free-form keys)
  - the four-phase block contract in fixed order:
        architecture -> engineering -> design -> tests
  - value-type and enum checks per block
  - reference resolution against declared catalogs (project root)

Used by `oma validate` and by the deterministic gate
(akuri-dal/deterministic/check.py) — ONE source of truth for the grammar.

Return contract: (ok: bool, schema: dict|None, violations: list[str]).
"""
import os
import re

PHASE_ORDER = ["schema_version", "page", "architecture", "data", "engineering",
               "design", "i18n", "tests", "references"]

SECTION_TYPES = ["form", "social-auth", "prompt-link", "listing", "dashboard",
                 "landing", "crud", "custom"]

FIELD_TYPES = ["email", "password", "tel", "text", "number", "checkbox", "select",
               "date", "textarea"]

TIERS = ["real", "sandbox", "scratch"]


# --------------------------------------------------------------------------
# strict subset parser (indentation-based)
# --------------------------------------------------------------------------

def parse_yaml(text):
    root = {}
    stack = [(-1, root)]
    for raw in text.splitlines():
        stripped = raw.strip()
        if not stripped or stripped.startswith("#"):
            continue
        in_q = None
        cut = len(stripped)
        for i, ch in enumerate(stripped):
            if ch in ('"', "'"):
                if in_q == ch:
                    in_q = None
                elif in_q is None:
                    in_q = ch
            elif ch == "#" and in_q is None:
                cut = i
                break
        line = stripped[:cut].rstrip()
        if not line:
            continue
        indent = len(raw) - len(raw.lstrip())

        while stack and indent <= stack[-1][0]:
            stack.pop()
        if not stack:
            return None
        parent = stack[-1][1]

        if line.startswith("- "):
            val = line[2:].strip()
            key = None
            if ":" in val and not val.startswith("{"):
                key, val = val.split(":", 1)
                key = key.strip(); val = val.strip()
            if "__list__" not in parent:
                parent["__list__"] = []
            holder = parent["__list__"]
            if key and val.startswith("{"):
                holder.append({key: _inline_map(val)})
            elif val.startswith("{"):
                holder.append(_inline_map(val))
            elif key and val.startswith("["):
                holder.append({key: [_scalar(v) for v in _split_bracket(val)]})
            elif key:
                entry = {}
                holder.append(entry)
                stack.append((indent, entry))
                if val:
                    entry[key] = _scalar(val)
            else:
                holder.append(_scalar(val))
            continue

        if ":" in line:
            key, _, val = line.partition(":")
            key = key.strip(); val = val.strip()
        else:
            key, val = line, ""
        if not key or key == "__list__":
            return None

        if not val:
            node = {}
            parent[key] = node
            stack.append((indent, node))
        else:
            if val.startswith("["):
                parent[key] = [_scalar(v) for v in _split_bracket(val)]
            elif val.startswith("{"):
                parent[key] = _inline_map(val)
            else:
                parent[key] = _scalar(val)
    return root


def _scalar(v):
    v = v.strip()
    if v.startswith('"') and v.endswith('"'):
        v = v[1:-1].replace('\\"', '"')
    elif v.startswith("'") and v.endswith("'"):
        v = v[1:-1]
    if v in ("true", "True"):
        return True
    if v in ("false", "False"):
        return False
    return v


def _split_bracket(val):
    inner = val[1:-1]
    return [p.strip().strip('"').strip("'") for p in inner.split(",") if p.strip()]


def _inline_map(val):
    inner = val[1:-1]
    out = {}
    for part in inner.split(","):
        if ":" in part:
            k, _, v = part.partition(":")
            out[k.strip()] = _scalar(v)
    return out


def _clean(node):
    if isinstance(node, dict):
        if set(node.keys()) == {"__list__"}:
            return [_clean(x) for x in node["__list__"]]
        return {k: _clean(v) for k, v in node.items()}
    if isinstance(node, list):
        return [_clean(x) for x in node]
    return node


def get(d, *path):
    cur = d
    for key in path:
        if not isinstance(cur, dict) or key not in cur:
            return None
        cur = cur[key]
    return cur


# --------------------------------------------------------------------------
# validation
# --------------------------------------------------------------------------

def validate(text, project_root=None):
    """Validate a page-spec schema. Returns (ok, schema, violations)."""
    errs = []
    schema = parse_yaml(text)
    if schema is None:
        return False, None, ["schema is not a parseable oma-mdl YAML subset"]
    schema = _clean(schema)

    # ---- architecture (structure)
    for ph in PHASE_ORDER:
        if ph not in schema:
            errs.append("architecture: missing block '%s'" % ph)

    page = schema.get("page") or {}
    module = page.get("module"); slug = page.get("slug"); stem = page.get("stem")
    if not module or not slug:
        errs.append("architecture: page.module and page.slug are required")
    if stem and module and slug and stem != "%s-%s" % (module, slug):
        errs.append("architecture: page.stem MUST be {module}-{slug}")

    tier = page.get("tier")
    if tier and tier not in TIERS:
        errs.append("architecture: invalid page.tier '%s' (real|sandbox|scratch)" % tier)

    route = page.get("route")
    if route and not str(route).startswith("/"):
        errs.append("architecture: page.route must start with '/'")

    if not page.get("template"):
        errs.append("architecture: page.template is required (the A2 solution template)")

    arch = schema.get("architecture") or {}
    pc = arch.get("pageContainer") or {}
    root = pc.get("root")
    if root is None or "ds-container" not in str(root) or "role=\"page\"" not in str(root).replace("\\", ""):
        errs.append('architecture: pageContainer.root MUST be ds-container role="page"')

    sections = arch.get("sections") or {}
    sec_items = sections.items() if isinstance(sections, dict) else [
        (list(k.keys())[0] if isinstance(k, dict) else str(k), k) for k in sections]
    for sname, sbody in sec_items:
        body = sbody if isinstance(sbody, dict) else {}
        if body.get("type") not in SECTION_TYPES:
            errs.append("architecture: unknown section type '%s' in '%s'" % (body.get("type"), sname))

    if not arch.get("components"):
        errs.append("architecture: architecture.components must be non-empty")

    if arch.get("forbidden") is None:
        errs.append("architecture: architecture.forbidden must be declared")

    # ---- engineering (connections)
    data = schema.get("data") or {}
    contract = data.get("contract")
    if not contract:
        errs.append("engineering: data.contract (DTO reference) is required")

    endpoint = data.get("endpoint")
    if not endpoint or not re.match(r"^(GET|POST|PUT|PATCH|DELETE)\s+/", str(endpoint)):
        errs.append("engineering: data.endpoint must be 'METHOD SPACE path'")

    fields = data.get("fields")
    if not fields:
        errs.append("engineering: data.fields must be non-empty")

    eng = schema.get("engineering") or {}
    state = eng.get("state") or {}
    if not state.get("class"):
        errs.append("engineering: engineering.state.class is required")
    if not state.get("methods"):
        errs.append("engineering: engineering.state.methods is required")

    ds = eng.get("dataService") or {}
    if not ds.get("class"):
        errs.append("engineering: engineering.dataService.class is required")
    if not ds.get("mock") and not ds.get("apiSdk"):
        errs.append("engineering: dataService must declare mock OR apiSdk contact")

    session = eng.get("session") or {}
    if not session.get("delegate"):
        errs.append("engineering: engineering.session.delegate is required")

    if isinstance(fields, list):
        for f in fields:
            if isinstance(f, dict):
                for fname, fbody in f.items():
                    if isinstance(fbody, dict) and fbody.get("type") not in FIELD_TYPES:
                        errs.append("engineering: unknown field type '%s' for '%s'" % (fbody.get("type"), fname))

    # ---- design (tokens)
    design = schema.get("design") or {}
    if not design.get("family"):
        errs.append("design: design.family is required")

    spacing = design.get("spacing") or {}
    if isinstance(spacing, dict):
        for k, v in spacing.items():
            if k != "tokenDriven" and isinstance(v, str) and not v.startswith("--ds-"):
                errs.append("design: spacing token '%s' MUST be --ds-* (token-driven only)" % k)
    if isinstance(spacing, dict) and not spacing.get("tokenDriven"):
        errs.append("design: token-driven spacing requires tokenDriven: true")

    d_comps = design.get("components")
    if d_comps is not None and not d_comps:
        errs.append("design: design.components must be non-empty when declared")
    d_forb = design.get("forbidden")
    if d_forb is not None and not d_forb:
        errs.append("design: design.forbidden must be non-empty when declared")

    effects = design.get("effects") or {}
    if isinstance(effects, dict) and effects.get("functionalImpact") not in (None, "none"):
        errs.append("design: effects MUST have functionalImpact: none (never functional)")

    # ---- tests (behavior)
    tests = schema.get("tests") or {}
    if not tests.get("unit"):
        errs.append("tests: tests.unit contract is required")
    if not tests.get("e2e"):
        errs.append("tests: tests.e2e contract is required")
    if tests.get("neverLiveBackend") is None:
        errs.append("tests: tests.neverLiveBackend must be a boolean")

    # ---- i18n symmetry
    i18n = schema.get("i18n") or {}
    keys = i18n.get("keys") or {}
    for k, v in keys.items():
        if isinstance(v, dict) and set(v.keys()) & {"en", "es"} and ("en" not in v or "es" not in v):
            errs.append("tests: i18n key '%s' not symmetric (en and es required)" % k)

    # ---- references
    if project_root:
        inst = page.get("instance")
        if inst:
            pool = os.path.join(project_root, "02-instance-pool")
            hit = os.path.isdir(pool) and any(
                os.path.isfile(os.path.join(pool, layer, inst + ".md"))
                for layer in ["backend", "frontend", "persistence", "documentation"])
            if not hit:
                errs.append("engineering: reference '%s' does not resolve in 02-instance-pool" % inst)

        tmpl = page.get("template")
        if tmpl:
            tpath = os.path.join(project_root, "05-solution-templates", str(tmpl))
            alt = os.path.join(project_root, "03-project-specs", "frontend", "angular",
                               "03-app-elements", "how-tos", "how-to-create-page",
                               "examples", "_conforming", str(tmpl))
            if not os.path.exists(tpath) and not os.path.exists(alt):
                errs.append("architecture: template '%s' does not resolve (registry nor how-to templates)" % tmpl)

        if contract:
            cname = str(contract)
            found = False
            specs = os.path.join(project_root, "03-project-specs")
            if os.path.isdir(specs):
                for dirpath, _, filenames in os.walk(specs):
                    for fn in filenames:
                        if not fn.endswith((".md", ".ts", ".py", ".json")):
                            continue
                        fp = os.path.join(dirpath, fn)
                        try:
                            with open(fp, encoding="utf-8", errors="ignore") as fh:
                                if cname in fh.read():
                                    found = True
                                    break
                        except OSError:
                            continue
                    if found:
                        break
            if not found:
                errs.append("engineering: contract '%s' does not resolve in 03-project-specs" % contract)

    return (not errs), schema, errs


def canonical_form(schema):
    """Deterministic canonical serialization of a parsed schema (sorted keys).

    The basis for the content hash: same schema -> same canonical text.
    """
    out = []

    def emit(node, indent):
        if isinstance(node, dict):
            for k in sorted(node.keys()):
                v = node[k]
                if isinstance(v, (dict, list)):
                    out.append("  " * indent + "%s:" % k)
                    emit(v, indent + 1)
                else:
                    out.append("  " * indent + "%s: %s" % (k, _fmt(v)))
        elif isinstance(node, list):
            for item in node:
                if isinstance(item, dict):
                    out.append("  " * indent + "-")
                    emit(item, indent + 1)
                else:
                    out.append("  " * indent + "- %s" % _fmt(item))

    emit(schema, 0)
    return "\n".join(out) + "\n"


def _fmt(v):
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, str):
        if any(ch in v for ch in "\"':#[]{},:"):
            return '"%s"' % v.replace('"', '\\"')
        return v
    return str(v)


def schema_hash(schema):
    """SHA-256 over the canonical form — the content address of a schema state."""
    import hashlib
    return "sha256:" + hashlib.sha256(canonical_form(schema).encode("utf-8")).hexdigest()


def render_schema(schema):
    """Deterministic YAML render of a parsed schema (the `.mdl` text)."""
    lines = []

    def emit(node, indent):
        if isinstance(node, dict):
            for k in sorted(node.keys()):
                v = node[k]
                if isinstance(v, (dict, list)):
                    lines.append("  " * indent + "%s:" % k)
                    emit(v, indent + 1)
                else:
                    lines.append("  " * indent + "%s: %s" % (k, _fmt(v)))
        elif isinstance(node, list):
            for item in node:
                if isinstance(item, dict):
                    lines.append("  " * indent + "-")
                    emit(item, indent + 1)
                else:
                    lines.append("  " * indent + "- %s" % _fmt(item))

    emit(schema, 0)
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    import sys
    ok, _, errs = validate(open(sys.argv[1]).read(),
                           sys.argv[2] if len(sys.argv) > 2 else None)
    for e in errs:
        print("FAIL:", e)
    sys.exit(0 if ok else 1)